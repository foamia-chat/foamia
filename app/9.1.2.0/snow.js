/* 雪 UI オーバーレイ v9: 物理ベースの雪。Claude風に、積雪を掴んで雪玉を転がし・投げ、2つ重ねると雪だるまになる。
   - v7: 雪だるまの組み立て演出、呼吸・視線・手振り・小ジャンプ、ばねによる揺れと着地のつぶれ、崩壊時のパーツ飛散。タッチ操作を改善
   - 奥行きを連続値で持つ（遠い雪ほど小さく・遅く・淡い。近い雪は大きくぼける）
   - 空気の流れ: 全体の風 + 画面を横切る突風 + 渦を巻く乱流（カールノイズ）。雪は質量に応じて遅れて追従する
   - 結晶は六方対称の樹枝・扇・角板・針などをその場で生成し、ひらひら傾きながら落ちる（傾くと薄く見え、光る）
   - ぼたん雪（かたまり）・霰（あられ）・粉雪を混ぜる
   - 着地した雪は一瞬残ってから積もる。積雪は入力欄上端に25〜30pxまで育ち、溶けずに残る（Claude実確認）。突風で舞い上がる
   - カーソル・指の動きで空気がかき混ぜられ、スクロールでも少し揺れる
   - フレーム時間を見て数を自動調整（省電力・低スペック端末・データセーバーでは控えめ）
   prefers-reduced-motion: reduce / data-motion="reduced" / 非表示タブでは自動停止。 */
(function () {
  'use strict';
  if (window.__fmSnow && window.__fmSnow.version >= 9) return;
  if (window.__fmSnow && typeof window.__fmSnow.stop === 'function') { try { window.__fmSnow.stop(); } catch (e) {} }
  var ID = 'fmSnowCanvas', KEY_ON = 'f-snow', KEY_DENSITY = 'f-snow-density';
  var SCALE = { light: 0.6, normal: 1, heavy: 1.45 };
  var COL = 6, MAX_PILE = 22, CAP_MAX = 28, TAU = Math.PI * 2;
  var enabled = true, density, running = false, rafId = 0, canvas = null, ctx = null, mq = null;
  var W = 0, H = 0, dpr = 1, flakes = [], pile = [], cap = [], landed = [], puffs = [];
  var last = 0, dark = false, themeAt = 0, sprites = null, cr = null, surf = null, surfAt = 0;
  var quality = 1, budget = 1, frameAvg = 16, slowFor = 0, fastFor = 0;
  var ptr = { x: -9999, y: -9999, vx: 0, vy: 0, at: 0 }, scrollKick = 0;
  var gust = { t: 0, next: 6, dur: 0, power: 0, dir: 1, front: 0 }, windBase = 0;
  var balls = [], men = [], held = null, pending = null, cursorSet = false, bits = [];
  var holdId = null, hold = { x: 0, y: 0, vx: 0, vy: 0, at: 0 };

  try { mq = window.matchMedia('(prefers-reduced-motion: reduce)'); } catch (e) {}
  try {
    density = 'light';
    localStorage.setItem(KEY_ON, '1');
    localStorage.setItem(KEY_DENSITY, 'light');
  } catch (e) { density = 'light'; }
  /* 端末の余力に合わせて上限を決める（初期値。実際のフレーム時間でさらに調整する） */
  try {
    var nav = typeof navigator !== 'undefined' ? navigator : null;
    if (nav) {
      if ((nav.hardwareConcurrency && nav.hardwareConcurrency <= 4) || (nav.deviceMemory && nav.deviceMemory <= 4)) budget = 0.75;
      if (nav.connection && nav.connection.saveData) budget = 0.5;
    }
  } catch (e) {}

  function isReducedMotion() {
    if (mq && mq.matches) return true;
    var root = document.documentElement;
    return !!(root && root.getAttribute('data-motion') === 'reduced');
  }
  function isDarkTheme() {
    var root = document.documentElement;
    var t = (root && root.getAttribute('data-theme')) || '';
    if (/dark|midnight|cyber|nord|crimson|obsidian|forest|mocha|velvet|dusk|space|ocean|night/i.test(t)) return true;
    try {
      var m = getComputedStyle(document.body || root).backgroundColor.match(/(\d+),\s*(\d+),\s*(\d+)/);
      return !!m && (m[1] * 299 + m[2] * 587 + m[3] * 114) / 1000 < 140;
    } catch (e) { return false; }
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- 乱流: 値ノイズのカール（発散しない渦の流れ） ---------- */
  var PERM = [];
  (function () { var i, j, t; for (i = 0; i < 256; i++) PERM[i] = i; for (i = 255; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = PERM[i]; PERM[i] = PERM[j]; PERM[j] = t; } for (i = 0; i < 256; i++) PERM[256 + i] = PERM[i]; })();
  function hash(x, y) { return PERM[(PERM[x & 255] + y) & 511] / 255; }
  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  var curl = { x: 0, y: 0 };
  function curlAt(x, y, t) {
    var s = 0.0042, e = 0.6, nx = x * s + t * 0.05, ny = y * s - t * 0.11;
    var dy = noise(nx, ny + e) - noise(nx, ny - e), dx = noise(nx + e, ny) - noise(nx - e, ny);
    curl.x = dy / (2 * e); curl.y = -dx / (2 * e);
    return curl;
  }

  /* ---------- 形: 一度だけ画像にしておく ---------- */
  function sprite(size, draw) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext && c.getContext('2d');
    if (g) draw(g, size / 2);
    return c;
  }
  function glow(g, r, rgb, core, a) {
    var rg = g.createRadialGradient(r, r, 0, r, r, r);
    rg.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
    rg.addColorStop(core, 'rgba(' + rgb + ',' + (a * 0.8) + ')');
    rg.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, r * 2, r * 2);
  }
  /* 六方対称の結晶。type: 0 樹枝 1 扇 2 角板 3 星形 4 針の束 */
  function drawCrystal(g, r, rgb, type, seed) {
    var R = r * 0.9, rand = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(seed * 7919 + 13);
    g.translate(r, r);
    g.strokeStyle = 'rgb(' + rgb + ')';
    g.fillStyle = 'rgba(' + rgb + ',0.55)';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.shadowColor = 'rgba(' + rgb + ',0.6)';
    g.shadowBlur = r * 0.08;
    var branches = [], n = type === 0 ? 3 + Math.floor(rand() * 3) : 2 + Math.floor(rand() * 2), i, j, k;
    for (i = 0; i < n; i++) branches.push([0.22 + (i + rand() * 0.6) / (n + 0.4) * 0.68, (0.12 + rand() * 0.22) * (1 - i / (n + 1) * 0.5), 0.45 + rand() * 0.35]);
    if (type === 2) {
      g.beginPath();
      for (i = 0; i < 6; i++) { var ang = i * Math.PI / 3; g.lineTo(Math.sin(ang) * R * 0.78, -Math.cos(ang) * R * 0.78); }
      g.closePath(); g.lineWidth = r * 0.05; g.fill(); g.stroke();
      g.beginPath();
      for (i = 0; i < 6; i++) { var a2 = i * Math.PI / 3; g.lineTo(Math.sin(a2) * R * 0.5, -Math.cos(a2) * R * 0.5); }
      g.closePath(); g.lineWidth = r * 0.03; g.stroke();
    }
    for (i = 0; i < 6; i++) {
      g.save();
      g.rotate(i * Math.PI / 3);
      if (type === 4) {
        g.lineWidth = r * 0.05;
        g.beginPath(); g.moveTo(0, -R * 0.15); g.lineTo(0, -R); g.stroke();
      } else {
        g.lineWidth = r * (type === 0 ? 0.075 : 0.09);
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R * (type === 2 ? 0.95 : 1)); g.stroke();
        for (j = 0; j < branches.length; j++) {
          var at = branches[j][0], len = branches[j][1], sp = branches[j][2];
          if (type === 1) {
            g.beginPath(); g.moveTo(0, -R * at); g.lineTo(-R * len, -R * (at + len * sp)); g.lineTo(0, -R * (at + len * 1.4)); g.lineTo(R * len, -R * (at + len * sp)); g.closePath(); g.fill(); g.lineWidth = r * 0.03; g.stroke();
          } else {
            g.lineWidth = r * (type === 0 ? 0.06 : 0.07) * (1 - j * 0.12);
            g.beginPath();
            g.moveTo(-R * len, -R * (at + len * sp)); g.lineTo(0, -R * at); g.lineTo(R * len, -R * (at + len * sp));
            g.stroke();
            if (type === 0 && len > 0.2) {
              for (k = 1; k <= 2; k++) {
                var f = k / 3, bx = R * len * f, by = -R * (at + len * sp * f), l2 = len * 0.32;
                g.lineWidth = r * 0.035;
                g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + R * l2 * 0.2, by - R * l2); g.moveTo(-bx, by); g.lineTo(-bx - R * l2 * 0.2, by - R * l2); g.stroke();
              }
            }
          }
        }
        if (type === 3) { g.beginPath(); g.arc(0, -R * 0.92, r * 0.07, 0, TAU); g.fill(); }
      }
      g.restore();
    }
    g.beginPath(); g.arc(0, 0, r * 0.1, 0, TAU); g.fillStyle = 'rgba(' + rgb + ',0.9)'; g.fill();
  }
  /* ぼたん雪: 小さな結晶がくっついた、ふわっとしたかたまり */
  function drawClump(g, r, rgb, seed) {
    var s = seed * 9973 + 7, rand = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (var i = 0; i < 9; i++) {
      var a = rand() * TAU, d = rand() * r * 0.45, rr = r * (0.28 + rand() * 0.3);
      var x = r + Math.cos(a) * d, y = r + Math.sin(a) * d;
      var rg = g.createRadialGradient(x, y, 0, x, y, rr);
      rg.addColorStop(0, 'rgba(' + rgb + ',0.75)');
      rg.addColorStop(0.6, 'rgba(' + rgb + ',0.35)');
      rg.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, r * 2, r * 2);
    }
  }
  function makeSprites(rgb) {
    var out = { dot: null, bokeh: null, graupel: null, crystals: [], clumps: [] }, i;
    out.dot = sprite(32, function (g, r) { glow(g, r, rgb, 0.5, 1); });
    out.bokeh = sprite(96, function (g, r) {
      var rg = g.createRadialGradient(r, r, r * 0.2, r, r, r);
      rg.addColorStop(0, 'rgba(' + rgb + ',0.55)'); rg.addColorStop(0.72, 'rgba(' + rgb + ',0.42)'); rg.addColorStop(0.9, 'rgba(' + rgb + ',0.5)'); rg.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = rg; g.fillRect(0, 0, r * 2, r * 2);
    });
    out.graupel = sprite(32, function (g, r) { glow(g, r, rgb, 0.7, 1); });
    for (i = 0; i < 12; i++) out.crystals.push(sprite(96, function (g, r) { drawCrystal(g, r, rgb, i % 5, i + 1); }));
    for (i = 0; i < 3; i++) out.clumps.push(sprite(64, function (g, r) { drawClump(g, r, rgb, i + 1); }));
    out.glint = sprite(32, function (g, r) {
      var rg = g.createRadialGradient(r, r, 0, r, r, r);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.25, 'rgba(255,255,255,0.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, r * 2, r * 2);
    });
    return out;
  }

  /* ---------- 雪片 ---------- */
  /* kind: 0 粉雪 1 結晶 2 ぼたん雪 3 霰 4 前ぼけ */
  function makeFlake(f, randomY) {
    f = f || {};
    var z = Math.pow(Math.random(), 1.35), roll = Math.random(), kind;
    if (z > 0.93) kind = 4;
    else if (z < 0.3) kind = roll < 0.85 ? 0 : 3;
    else kind = roll < 0.42 ? 1 : roll < 0.62 ? 2 : roll < 0.72 ? 3 : 0;
    var size = kind === 4 ? rnd(9, 16) : kind === 1 ? 3 + z * rnd(6, 10) : kind === 2 ? 3.5 + z * rnd(5, 8) : kind === 3 ? 1.1 + z * 2 : 0.7 + z * 2.4;
    /* 終端速度(px/s): 霰は速く、樹枝結晶やぼたん雪は空気抵抗で遅い。遠いほど画面上では遅く見える */
    var vt = (kind === 3 ? rnd(95, 135) : kind === 1 ? rnd(34, 52) : kind === 2 ? rnd(46, 66) : rnd(30, 50)) * (0.42 + z * 0.78);
    f.z = z; f.kind = kind; f.r = size; f.vt = vt;
    f.tau = kind === 3 ? 0.18 : kind === 1 ? rnd(0.5, 0.9) : kind === 2 ? rnd(0.45, 0.75) : rnd(0.25, 0.45);
    f.x = Math.random() * (W || 800);
    f.y = randomY ? Math.random() * (H || 600) : -size * 2 - rnd(0, 80);
    f.vx = 0; f.vy = vt;
    f.alpha = kind === 4 ? rnd(0.12, 0.24) : (0.3 + z * 0.6) * (kind === 0 ? 0.85 : 1);
    f.sprite = kind === 1 ? Math.floor(Math.random() * 12) : kind === 2 ? Math.floor(Math.random() * 3) : 0;
    f.ph = rnd(0, TAU); f.fq = kind === 1 ? rnd(1.1, 2.2) : rnd(0.5, 1.3); f.amp = kind === 1 ? rnd(10, 26) : kind === 2 ? rnd(6, 14) : rnd(2, 8);
    f.rot = rnd(0, TAU); f.spin = rnd(-0.9, 0.9) * (kind === 1 ? 1 : 0.4);
    f.tilt = 0; f.glintAt = 0;
    return f;
  }
  function targetCount() {
    var base = Math.max(45, Math.min(200, Math.round(W * H / 8200)));
    return Math.max(18, Math.round(base * (SCALE[density] || 1) * budget * quality));
  }
  function syncCount() {
    var n = targetCount();
    while (flakes.length < n) flakes.push(makeFlake(null, true));
    if (flakes.length > n) flakes.length = n;
  }
  function resize() {
    if (!canvas) return;
    var oldW = W;
    W = window.innerWidth || document.documentElement.clientWidth || 800;
    H = window.innerHeight || document.documentElement.clientHeight || 600;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (oldW !== W) {
      pile = [];
      for (var i = 0; i <= Math.ceil(W / COL); i++) pile.push(2 + Math.sin(i * 0.08) * 1.2 + Math.sin(i * 0.029 + 1) * 0.9);
    }
    syncCount();
  }
  function ensureCanvas() {
    if (canvas && canvas.isConnected) return;
    canvas = document.getElementById(ID);
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = ID;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
      (document.body || document.documentElement).appendChild(canvas);
    }
    ctx = canvas.getContext && canvas.getContext('2d');
    resize();
  }
  function clear() { if (ctx && W && H) ctx.clearRect(0, 0, W, H); }

  /* ---------- 積雪 ---------- */
  function heap(arr, x, amount, max) {
    var i = Math.round(x / COL);
    for (var k = -2; k <= 2; k++) {
      var j = i + k;
      if (j >= 0 && j < arr.length) arr[j] = Math.min(max, arr[j] + amount / (1 + k * k));
    }
  }
  /* 安息角でならす（急な段差は崩れて隣へ流れる）＋ゆっくり解ける */
  function settle(arr, dt, melt, floor) {
    var lim = 1.6, i, d;
    for (i = 1; i < arr.length; i++) {
      d = arr[i] - arr[i - 1];
      if (d > lim) { d = (d - lim) * 0.25; arr[i] -= d; arr[i - 1] += d; }
      else if (d < -lim) { d = (-d - lim) * 0.25; arr[i] += d; arr[i - 1] -= d; }
    }
    for (i = 0; i < arr.length; i++) if (arr[i] > floor) arr[i] = Math.max(floor, arr[i] - melt * dt * (0.6 + arr[i] / 14));
  }
  function findSurface() {
    if (!canvas.getBoundingClientRect || !document.querySelector) return null;
    var h = document.getElementById('rdH');
    var el = h && h.offsetParent ? h : document.querySelector('.composer-stack');
    cr = canvas.getBoundingClientRect();
    if (!el || !cr.width) return null;
    var r = el.getBoundingClientRect(), k = W / cr.width;
    if (!r.width || r.bottom <= 0 || r.top >= cr.height) return null;
    var s = { x: (r.left - cr.left) * k, y: (r.top - cr.top) * k, w: r.width * k };
    s.rad = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, r.height / 2);
    var n = Math.floor(s.w / COL) + 1;
    if (cap.length !== n) { cap = []; while (cap.length < n) cap.push(4.6 + Math.sin(cap.length * 0.33) * 1.4 + Math.random() * 0.9); }
    return s;
  }
  function lift(x) {
    var d = Math.max(0, Math.min(x, surf.w - x)), R = surf.rad;
    return d >= R ? 0 : R - Math.sqrt(R * R - (R - d) * (R - d));
  }
  function capTop(sx) { return surf.y + lift(sx) - (cap[Math.round(sx / COL)] || 0); }
  function drawSnowLine(arr, baseX, baseYFn, fill, edge) {
    ctx.beginPath();
    var i, x;
    for (i = 0; i < arr.length; i++) { x = i * COL; ctx.lineTo(baseX + x, baseYFn(x) - arr[i]); }
    for (i = arr.length - 1; i >= 0; i--) { x = i * COL; ctx.lineTo(baseX + x, baseYFn(x) + 0.5); }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (edge) {
      ctx.beginPath();
      for (i = 0; i < arr.length; i++) { x = i * COL; if (i) ctx.lineTo(baseX + x, baseYFn(x) - arr[i]); else ctx.moveTo(baseX + x, baseYFn(x) - arr[i]); }
      ctx.strokeStyle = edge;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  function drawCap() {
    if (!surf || !cap.length) return;
    var any = false;
    for (var i = 0; i < cap.length; i++) if (cap[i] > 0.3) { any = true; break; }
    if (!any) return;
    var g = ctx.createLinearGradient(0, surf.y - CAP_MAX, 0, surf.y);
    g.addColorStop(0, dark ? 'rgba(250,253,255,0.95)' : 'rgba(255,255,255,0.96)');
    g.addColorStop(1, dark ? 'rgba(214,232,248,0.85)' : 'rgba(196,222,240,0.9)');
    drawSnowLine(cap, surf.x, function (x) { return surf.y + lift(x); }, g, dark ? 'rgba(255,255,255,0.55)' : 'rgba(150,190,220,0.55)');
  }
  function drawDrift() {
    var g = ctx.createLinearGradient(0, H - MAX_PILE, 0, H);
    g.addColorStop(0, dark ? 'rgba(244,250,255,0.42)' : 'rgba(170,206,230,0.42)');
    g.addColorStop(1, dark ? 'rgba(220,236,250,0.12)' : 'rgba(196,224,240,0.2)');
    drawSnowLine(pile, 0, function () { return H; }, g, dark ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.6)');
  }
  /* 積もった雪のきらめき（暗いテーマのみ・ごく少数） */
  function sparkleSnow(t) {
    if (!dark || !sprites) return;
    for (var i = 0; i < 3; i++) {
      var j = Math.floor(noise(t * 0.7 + i * 31, i * 7) * pile.length * 1.7) % pile.length;
      var tw = Math.max(0, Math.sin(t * 2.3 + i * 2.1));
      if (tw < 0.85 || pile[j] < 3) continue;
      ctx.globalAlpha = (tw - 0.85) * 4;
      ctx.drawImage(sprites.glint, j * COL - 3, H - pile[j] - 3 + 2, 6, 6);
    }
  }

  /* ---------- 舞い上がる粉雪・着地 ---------- */
  function puff(x, y, n, speed, windX) {
    for (var i = 0; i < n && puffs.length < 120; i++) {
      var a = -Math.PI / 2 + rnd(-1.2, 1.2), v = rnd(speed * 0.4, speed * 1.4);
      puffs.push({ x: x + rnd(-4, 4), y: y, vx: Math.cos(a) * v + (windX || 0), vy: Math.sin(a) * v, life: rnd(0.7, 1.4), max: 1.4, r: rnd(1.2, 3.6), kind: Math.random() < 0.3 ? 1 : 0, s: Math.floor(Math.random() * 12) });
    }
  }
  function land(f, x, y, onCap) {
    if (landed.length >= 70) landed.shift();
    landed.push({ x: x, y: y, r: f.r, kind: f.kind, s: f.sprite, rot: f.rot, a: f.alpha, life: f.kind === 3 ? 0.25 : rnd(0.5, 1.1), onCap: onCap });
  }
  function sweep(arr, at, x, y, power) {
    var i = Math.round(at / COL), got = 0;
    for (var k = -3; k <= 3; k++) {
      if (arr[i + k] > 0.4) { got += arr[i + k] * 0.35 * power; arr[i + k] *= 1 - 0.35 * power; }
    }
    if (got > 1.2) puff(x, y, Math.min(9, Math.round(got / 1.6)), 70, ptr.vx * 0.15);
  }
  function brush(x, y, speed) {
    if (!running || held) return;
    /* PCではホバー移動だけで積雪が削れて消えてしまうため、なでても積雪は減らさない（粉雪だけ舞う） */
    if (surf && x > surf.x && x < surf.x + surf.w && Math.abs(y - (surf.y - 4)) < 22) {
      if (speed > 500 && Math.random() < 0.25) puff(x, surf.y - capAt(x), 2, 35, ptr.vx * 0.1);
    }
    else if (y > H - MAX_PILE - 14 && speed > 700 && Math.random() < 0.2) puff(x, H - (pile[clamp(Math.round(x / COL), 0, Math.max(0, pile.length - 1))] || 0), 2, 35, ptr.vx * 0.1);
  }
  /* 突風が積雪の上をなでると、少しだけ雪煙が上がる */
  function spindrift(windX, dt) {
    var strength = Math.abs(windX);
    if (strength < 45 || Math.random() > dt * (strength - 40) * 0.05) return;
    var arr = surf && Math.random() < 0.4 ? cap : pile, j = Math.floor(Math.random() * arr.length);
    if (!arr.length || arr[j] < 2.5) return;
    arr[j] -= 0.8;
    if (arr === cap) puff(surf.x + j * COL, capTop(j * COL), 3, 25, windX * 0.8);
    else puff(j * COL, H - arr[j], 3, 25, windX * 0.8);
  }

  /* ---------- 風 ---------- */
  function updateGust(dt) {
    gust.t += dt;
    if (gust.dur <= 0 && gust.t > gust.next) {
      gust.dur = rnd(2.5, 5.5); gust.t = 0; gust.next = rnd(7, 18);
      gust.power = rnd(35, 85); gust.dir = Math.random() < 0.75 ? (windBase >= 0 ? 1 : -1) : (windBase >= 0 ? -1 : 1);
      gust.front = gust.dir > 0 ? -W * 0.3 : W * 1.3;
    }
    if (gust.dur > 0) { gust.dur -= dt; gust.front += gust.dir * W * 0.55 * dt; }
  }
  /* 位置xでの突風の強さ: 前線が通り過ぎた場所ほど強く、時間とともに弱まる */
  function gustAt(x) {
    if (gust.dur <= 0) return 0;
    var behind = (gust.front - x) * gust.dir;
    if (behind < 0) return 0;
    var ramp = Math.min(1, behind / (W * 0.25)), fade = Math.min(1, gust.dur / 1.2);
    return gust.dir * gust.power * ramp * fade;
  }

  /* ---------- 1コマ ---------- */
  function tick(ts) {
    if (!running || !ctx) return;
    if (document.hidden || !enabled || isReducedMotion()) { stop(); return; }
    var raw = last ? ts - last : 16;
    var dt = Math.min(0.05, raw / 1000);
    last = ts;
    adapt(raw);
    if (!sprites || ts - themeAt > 1000) {
      themeAt = ts;
      var d = isDarkTheme();
      if (!sprites || d !== dark) { dark = d; sprites = makeSprites(dark ? '255,255,255' : '112,166,206'); }
    }
    var t = ts / 1000;
    windBase = Math.sin(t * 0.071) * 14 + Math.sin(t * 0.023 + 2) * 10;
    updateGust(dt);
    var turb = 26 + (gust.dur > 0 ? gust.power * 0.45 : 0);
    if (!surfAt || ts - surfAt > 350) { surfAt = ts; surf = findSurface(); }
    var pAge = ts - ptr.at, pActive = pAge < 160, pvx = ptr.vx, pvy = ptr.vy;
    if (!pActive) { ptr.vx *= 0.9; ptr.vy *= 0.9; }
    var kick = scrollKick; scrollKick *= Math.pow(0.02, dt);

    settle(pile, dt, 0, 1.2);
    if (cap.length) settle(cap, dt, 0, 0);
    spindrift(windBase + gustAt(W / 2), dt);

    clear();
    drawDrift();
    sparkleSnow(t);
    drawCap();

    var i, f, n = flakes.length;
    for (i = 0; i < n; i++) {
      f = flakes[i];
      var depth = 0.35 + f.z * 0.65;
      /* 空気の速度 = 全体の風 + 突風 + 渦 */
      var c = curlAt(f.x, f.y, t);
      var ax = (windBase + gustAt(f.x)) + c.x * turb * 2.2;
      var ay = f.vt + c.y * turb * 1.4;
      /* 指・カーソルが空気を引きずる */
      if (pActive || Math.abs(pvx) + Math.abs(pvy) > 40) {
        var dx = f.x - ptr.x, dy = f.y - ptr.y, q = dx * dx + dy * dy, R2 = 110 * 110;
        if (q < R2) {
          var fall = 1 - q / R2;
          ax += pvx * 0.55 * fall + (-dy) * fall * 0.9;
          ay += pvy * 0.55 * fall + dx * fall * 0.9;
        }
      }
      ay += kick * depth;
      /* 質量に応じて空気の速度へ遅れて追従する */
      var k = Math.min(1, dt / f.tau);
      f.vx += (ax - f.vx) * k;
      f.vy += (ay - f.vy) * k;
      /* ひらひら: 板状の結晶は横にすべりながら傾く（落ち葉のような振り子運動） */
      f.ph += f.fq * dt * TAU * 0.5;
      var sw = Math.sin(f.ph);
      f.tilt = sw;
      var sx = Math.cos(f.ph) * f.amp * f.fq * 0.5;
      f.x += (f.vx + sx) * dt * depth;
      f.y += f.vy * dt * depth * (f.kind === 1 ? 1 - Math.abs(sw) * 0.25 : 1);
      f.rot += f.spin * dt;

      /* 入力欄の上に着地 */
      if (surf && f.kind !== 4 && f.z > 0.25) {
        var px = f.x - surf.x;
        if (px > 2 && px < surf.w - 2) {
          var top = capTop(px);
          if (f.y >= top - f.r * 0.3 && f.y - f.vy * dt * depth < top + 3) {
            land(f, f.x, top, true);
            heap(cap, px, f.r * (f.kind === 2 ? 0.34 : 0.2), CAP_MAX);
            makeFlake(f, false);
            continue;
          }
        }
      }
      /* 画面下に着地（遠い雪は手前の地面より奥に消える） */
      var floor = f.kind === 4 ? H + f.r * 2 : H - (pile[clamp(Math.round(f.x / COL), 0, pile.length - 1)] || 0) * (0.4 + f.z * 0.6);
      if (f.y >= floor) {
        if (f.kind !== 4 && f.z > 0.2) { land(f, f.x, floor, false); heap(pile, f.x, f.r * (f.kind === 2 ? 0.22 : 0.13), MAX_PILE); }
        makeFlake(f, false);
        continue;
      }
      if (f.y < -f.r * 4 - 100) f.y = -f.r * 2;
      if (f.x < -f.r * 2) f.x = W + f.r * 2;
      else if (f.x > W + f.r * 2) f.x = -f.r * 2;
      drawFlake(f, t, depth);
    }
    drawLanded(dt);
    drawPuffs(dt, windBase);
    updateToys(dt, t);
    ctx.globalAlpha = 1;
    rafId = window.requestAnimationFrame(tick);
  }
  function drawFlake(f, t, depth) {
    var r = f.r, a = f.alpha;
    if (dark && f.kind === 0) a *= 0.75 + 0.25 * Math.sin(t * 3 + f.ph * 5);
    ctx.globalAlpha = a;
    if (f.kind === 1 || f.kind === 2) {
      /* 傾くと薄く見える（奥行き方向の縮み）。結晶は向きによって一瞬光る */
      var squash = f.kind === 1 ? 0.3 + 0.7 * Math.abs(Math.cos(f.tilt * 1.2)) : 0.8 + 0.2 * Math.abs(Math.cos(f.tilt));
      var c = Math.cos(f.rot) * dpr, s = Math.sin(f.rot) * dpr;
      ctx.setTransform(c, s, -s * squash, c * squash, f.x * dpr, f.y * dpr);
      ctx.drawImage(f.kind === 1 ? sprites.crystals[f.sprite] : sprites.clumps[f.sprite], -r, -r, r * 2, r * 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (f.kind === 1 && f.z > 0.45 && Math.abs(f.tilt) > 0.985) {
        ctx.globalAlpha = (Math.abs(f.tilt) - 0.985) * 50 * (dark ? 0.9 : 0.6);
        ctx.drawImage(sprites.glint, f.x - r * 0.8, f.y - r * 0.8, r * 1.6, r * 1.6);
      }
    } else if (f.kind === 4) {
      ctx.drawImage(sprites.bokeh, f.x - r, f.y - r, r * 2, r * 2);
    } else {
      /* 速く動く手前の粒は、動きの向きに少しだけ伸ばす（モーションブラー） */
      var sp = Math.sqrt(f.vx * f.vx + f.vy * f.vy) * depth;
      var img = f.kind === 3 ? sprites.graupel : sprites.dot;
      if (sp > 70 && f.z > 0.4) {
        var ang = Math.atan2(f.vy, f.vx), st = Math.min(2.2, 1 + (sp - 70) / 90);
        var ca = Math.cos(ang) * dpr, sa = Math.sin(ang) * dpr;
        ctx.setTransform(ca * st, sa * st, -sa, ca, f.x * dpr, f.y * dpr);
        ctx.drawImage(img, -r, -r, r * 2, r * 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else {
        ctx.drawImage(img, f.x - r, f.y - r, r * 2, r * 2);
      }
    }
  }
  function drawLanded(dt) {
    for (var i = landed.length - 1; i >= 0; i--) {
      var p = landed[i];
      p.life -= dt;
      if (p.life <= 0) { landed.splice(i, 1); continue; }
      var r = p.r * (0.55 + p.life * 0.4);
      ctx.globalAlpha = p.a * Math.min(1, p.life * 2);
      if (p.kind === 1) {
        var c = Math.cos(p.rot) * dpr, s = Math.sin(p.rot) * dpr;
        ctx.setTransform(c, s * 0.35, -s, c * 0.35, p.x * dpr, (p.y - r * 0.15) * dpr);
        ctx.drawImage(sprites.crystals[p.s], -r, -r, r * 2, r * 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else {
        ctx.drawImage(p.kind === 2 ? sprites.clumps[p.s] : sprites.dot, p.x - r, p.y - r * 0.6, r * 2, r * 1.2);
      }
    }
  }
  function drawPuffs(dt, windX) {
    for (var i = puffs.length - 1; i >= 0; i--) {
      var p = puffs[i];
      p.life -= dt;
      if (p.life <= 0) { puffs.splice(i, 1); continue; }
      p.vx += (windX * 0.8 - p.vx) * Math.min(1, dt * 1.5);
      p.vy += 110 * dt;
      p.vy *= 1 - Math.min(0.5, dt * 0.8);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.globalAlpha = Math.min(1, p.life / 0.5) * 0.8;
      ctx.drawImage(p.kind ? sprites.crystals[p.s] : sprites.dot, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
  }

  /* ---------- 雪玉・雪だるま（Claude風の遊び） ---------- */
  function groundAt(x) {
    if (surf && x > surf.x + 4 && x < surf.x + surf.w - 4) return capTop(x - surf.x);
    return H - (pile[clamp(Math.round(x / COL), 0, Math.max(0, pile.length - 1))] || 0);
  }
  function capAt(x) { return surf ? (cap[Math.round((x - surf.x) / COL)] || 0) : 0; }
  function scoop(x, amount) {
    if (!surf) return;
    var i = Math.round((x - surf.x) / COL);
    for (var k = -4; k <= 4; k++) if (cap[i + k] != null) cap[i + k] = Math.max(0, cap[i + k] - amount / (1 + Math.abs(k) * 0.7));
  }
  function manTop(m) { return m.y - m.r1 * 2 - m.r2 * 1.65; }
  function surfaceAt(x, y, r) {
    if (surf && x > surf.x && x < surf.x + surf.w && Math.abs((y + r) - capTop(x - surf.x)) < 34) return 'cap';
    return 'floor';
  }
  function beyondCapEdge(x) {
    if (!surf) return 0;
    if (x <= surf.x + 2) return -1;
    if (x >= surf.x + surf.w - 2) return 1;
    return 0;
  }
  function dropOut(toy, dir) {
    toy.fallOut = true; toy.rest = false;
    toy.vx = dir * Math.max(70, Math.abs(toy.vx || 0) * 0.45);
    toy.vy = Math.max(toy.vy || 0, 30);
    puff(toy.x, toy.man ? toy.y - toy.r1 : toy.y, 10, 55, dir * 45);
  }
  function hitToy(x, y, slop) {
    var i, b, m, s = slop || 8;
    for (i = men.length - 1; i >= 0; i--) { m = men[i]; if (!m.fallOut && Math.abs(x - m.x) < m.r1 + s && y > manTop(m) - s && y < m.y + s) return m; }
    for (i = balls.length - 1; i >= 0; i--) { b = balls[i]; var dx = x - b.x, dy = y - b.y; if (!b.fallOut && dx * dx + dy * dy < (b.r + s) * (b.r + s)) return b; }
    return null;
  }
  function grabbable(x, y) {
    if (hitToy(x, y)) return true;
    if (surf && x > surf.x + 2 && x < surf.x + surf.w - 2 && capAt(x) > 0.7 && y > capTop(x - surf.x) - 16 && y < surf.y + 6) return true;
    return y > H - 26 && (pile[clamp(Math.round(x / COL), 0, Math.max(0, pile.length - 1))] || 0) > 3;
  }
  function removeToy(list, toy) { var k = list.indexOf(toy); if (k >= 0) list.splice(k, 1); }
  function trimToys() {
    while (balls.length + men.length > 14) {
      var b = balls.filter(function (v) { return v && v !== held && v.rest; })[0];
      if (b) { puff(b.x, b.y, 10, 60, 0); balls.splice(balls.indexOf(b), 1); }
      else if (men.length && men[0] !== held) { puff(men[0].x, men[0].y - men[0].r1, 16, 80, 0); men.shift(); }
      else break;
    }
  }
  function makeSnowman(base, head) {
    if (!base || !head || base === head || balls.indexOf(base) < 0) return;
    var r1 = Math.max(base.r, head.r * 1.25), r2 = Math.min(head.r, r1 * 0.72);
    var m = { man: true, x: (base.x + head.x) / 2, y: groundAt(base.x), r1: r1, r2: Math.max(7, r2),
      vx: 0, vy: 0, rest: true, lean: 0, lift: 0, targetX: null, surface: base.surface || surfaceAt(base.x, base.y, base.r), born: performance.now() / 1000, seed: Math.random() * 10,
      scarf: ['#d94f4f', '#3f7fbf', '#39a06b', '#e08a2e', '#8a5fc0'][Math.floor(Math.random() * 5)] };
    m.px = m.x; m.sq = 0; m.sv = -1.6; m.tl = 0; m.tv = 0; m.hx = 0; m.hv = 0; m.look = 0; m.scared = 0; m.hopT = 0; m.hop = 0; m.wave = 0; m.next = rnd(3, 6); m.sparked = false;
    removeToy(balls, base);
    removeToy(balls, head);
    men.push(m); trimToys();
    puff(m.x, m.y - r1 * 1.6, 14, 55, 0);
  }
  function breakMan(m, vx) {
    var i = men.indexOf(m); if (i < 0) return;
    men.splice(i, 1);
    scatter(m, vx);
    puff(m.x, m.y - m.r1, 30, 130, vx * 0.25);
    balls.push({ x: m.x, y: m.y - m.r1, r: m.r1, vx: vx * 0.35 + rnd(-70, 70), vy: -140, rot: 0, rest: false, born: 0 });
    balls.push({ x: m.x + rnd(-8, 8), y: manTop(m) + m.r2, r: m.r2, vx: vx * 0.5 + rnd(-90, 90), vy: -190, rot: 0, rest: false, born: 0 });
    trimToys();
  }
  function updateToys(dt, t) {
    var i, j, b, m, g;
    var ballList = balls.slice(); /* 更新中の雪だるま化・崩れ・上限削除で配列が変わっても落ちないようにする */
    for (i = ballList.length - 1; i >= 0; i--) {
      b = ballList[i];
      if (!b || balls.indexOf(b) < 0) continue;
      if (b.fallOut) {
        b.vy += 950 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * dt / b.r;
        if (b.y - b.r > H + 50 || b.x < -b.r * 3 || b.x > W + b.r * 3) { removeToy(balls, b); continue; }
      } else if (b !== held) {
        if (b.rest) {
          b.x += b.vx * dt; b.rot += b.vx * dt / b.r; b.vx *= Math.pow(0.12, dt); if (Math.abs(b.vx) < 4) b.vx = 0;
          var edge = b.surface === 'cap' ? beyondCapEdge(b.x) : 0;
          if (edge) dropOut(b, edge); else b.y = groundAt(b.x) - b.r;
        }
        else {
          b.vy += 950 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * dt / b.r;
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.55; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.55; }
          /* 雪だるまに強く当たると崩れる */
          for (j = 0; j < men.length; j++) {
            m = men[j];
            if (Math.abs(b.x - m.x) < m.r1 + b.r * 0.6 && b.y > manTop(m) && b.y < m.y) {
              if (Math.sqrt(b.vx * b.vx + b.vy * b.vy) > 520) { breakMan(m, b.vx); puff(b.x, b.y, 16, 100, b.vx * 0.3); removeToy(balls, b); b = null; }
              else { m.tv += clamp(b.vx * 0.004, -2.2, 2.2); m.sv += 0.9; m.scared = 0.7; b.vx = (b.x < m.x ? -1 : 1) * Math.max(60, Math.abs(b.vx) * 0.5); b.x = m.x + (b.x < m.x ? -1 : 1) * (m.r1 + b.r * 0.6); }
              break;
            }
          }
          if (!b) continue;
          /* 休んでいる雪玉の上に落ちたら雪だるま */
          var stacked = false;
          for (j = 0; j < balls.length; j++) {
            var o = balls[j];
            if (!o || o === b || !o.rest || b.vy < 30) continue;
            if (Math.abs(b.x - o.x) < (b.r + o.r) * 0.82 && b.y + b.r > o.y - o.r * 0.95 && b.y < o.y + o.r * 0.25) {
              if (b.vy < 760) { makeSnowman(o, b); stacked = true; }
              else { puff(b.x, b.y, 18, 110, b.vx * 0.3); removeToy(balls, b); stacked = true; }
              break;
            }
          }
          if (stacked) continue;
          g = groundAt(b.x) - b.r;
          if (b.y >= g) {
            b.y = g;
            if (Math.abs(b.vy) > 150) { b.vy = 0; b.vx *= 0.4; b.rest = true; b.surface = surfaceAt(b.x, b.y, b.r); puff(b.x, g + b.r, 8, 45, b.vx * 0.2); }
            else { b.vy = 0; b.rest = true; b.surface = surfaceAt(b.x, b.y, b.r); heap(surf && b.x > surf.x && b.x < surf.x + surf.w ? cap : pile, surf && b.x > surf.x && b.x < surf.x + surf.w ? b.x - surf.x : b.x, 0.4, CAP_MAX); }
          }
        }
      }
      drawBall(b);
    }
    var manList = men.slice();
    for (i = manList.length - 1; i >= 0; i--) {
      m = manList[i];
      if (!m || men.indexOf(m) < 0) continue;
      if (m.fallOut) {
        m.vy += 950 * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.lean = (m.lean || 0) + dt * (m.vx < 0 ? -0.7 : 0.7);
        if (m.y - m.r1 * 3 > H + 60) { removeToy(men, m); continue; }
      } else if (m === held) {
        var tx = m.targetX == null ? m.x : m.targetX, dxm = tx - m.x;
        m.x += dxm * Math.min(1, dt * 10);
        m.lean = clamp(dxm * 0.0035, -0.16, 0.16);
        m.lift += ((m.targetLift || 0) - (m.lift || 0)) * Math.min(1, dt * 10);
        m.y = groundAt(m.x) - (m.lift || 0);
      } else if (m !== held) {
        if (m.rest) {
          m.x += (m.vx || 0) * dt;
          var lim = slideRange(m);
          if (m.x < lim.lo || m.x > lim.hi) { m.x = clamp(m.x, lim.lo, lim.hi); m.tv += clamp(m.vx * 0.006, -1.5, 1.5); m.vx *= -0.4; }
          if (Math.abs(m.vx) > 35 && Math.random() < dt * 14) puff(m.x - (m.vx > 0 ? 1 : -1) * m.r1 * 0.8, m.y - 2, 2, 28, -m.vx * 0.15);
          m.vx = (m.vx || 0) * Math.pow(0.08, dt); if (Math.abs(m.vx) < 3) m.vx = 0;
          m.lean = (m.lean || 0) * Math.pow(0.02, dt) + clamp((m.vx || 0) * 0.00045, -0.08, 0.08);
          m.lift = 0; m.y = groundAt(m.x);
        }
        else {
          m.vy += 950 * dt; m.x += m.vx * dt; m.y += m.vy * dt;
          m.x = clamp(m.x, m.r1, W - m.r1);
          g = groundAt(m.x);
          if (m.y >= g) {
            m.y = g;
            if (m.vy > 640) { breakMan(m, m.vx); continue; }
            m.sv += clamp(m.vy * 0.006, 0.8, 3.5); m.vy = 0; m.vx = 0; m.rest = true; puff(m.x, g, 10, 50, 0);
          }
        }
      }
      animateMan(m, dt, t);
      drawMan(m, t);
    }
    drawBits(dt);
  }
  function drawBall(b) {
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.ellipse(b.x, groundAt(b.x) + 2, b.r * 0.9, b.r * 0.22, 0, 0, TAU);
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.28)' : 'rgba(90,130,165,0.25)'; ctx.fill();
    var rg = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.15, b.x, b.y, b.r);
    rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.72, dark ? '#eef5fb' : '#f4f9fd'); rg.addColorStop(1, dark ? '#c3d6e8' : '#c9ddef');
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.fillStyle = rg; ctx.fill();
    ctx.strokeStyle = 'rgba(130,170,205,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(150,185,215,0.5)';
    for (var i = 0; i < 5; i++) {
      var a = b.rot + i * 2.4, d = b.r * (0.35 + (i % 3) * 0.2);
      ctx.beginPath(); ctx.arc(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * 0.8, Math.max(1, b.r * 0.07), 0, TAU); ctx.fill();
    }
  }
  /* ---------- 雪だるまのアニメーション ---------- */
  function slideRange(m) {
    return m.surface === 'cap' && surf
      ? { lo: surf.x + m.r1 * 0.55, hi: surf.x + surf.w - m.r1 * 0.55 }
      : { lo: m.r1, hi: W - m.r1 };
  }
  function ease(p) { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); }
  /* 少し行き過ぎてから戻る */
  function pop(p) { p = clamp(p, 0, 1); var q = p - 1; return 1 + 2.7 * q * q * q + 1.7 * q * q; }
  function animateMan(m, dt, t) {
    var age = t - m.born, isHeld = m === held;
    var v = dt > 0 ? clamp((m.x - m.px) / dt, -900, 900) : 0;
    m.px = m.x;
    /* ばね: つぶれ・胴の揺れ・遅れてついてくる頭 */
    m.sv += (-190 * m.sq - 11 * m.sv) * dt; m.sq = clamp(m.sq + m.sv * dt, -0.22, 0.22);
    m.tv += (-70 * (m.tl - clamp(v * 0.00035, -0.12, 0.12)) - 6 * m.tv) * dt; m.tl = clamp(m.tl + m.tv * dt, -0.3, 0.3);
    var hxTo = clamp(-v * 0.025, -m.r2 * 0.45, m.r2 * 0.45);
    m.hv += (-150 * (m.hx - hxTo) - 10 * m.hv) * dt; m.hx = clamp(m.hx + m.hv * dt, -m.r2 * 0.6, m.r2 * 0.6);
    /* 視線: 近くの指・カーソルを追う。いなければ時々きょろきょろ */
    var near = ptr.x > -9000 && Math.abs(ptr.x - m.x) < 260 && Math.abs(ptr.y - m.y) < 220;
    var lookTo = near ? clamp((ptr.x - m.x) / 110, -1, 1) : Math.sin(t * 0.45 + m.seed * 3) > 0.6 ? 1 : Math.sin(t * 0.45 + m.seed * 3) < -0.6 ? -1 : 0;
    m.look += (lookTo - m.look) * Math.min(1, dt * 6);
    m.scared = Math.max(0, m.scared - dt);
    if (isHeld || Math.abs(v) > 120) m.scared = 0.35;
    if (m.wave > 0) m.wave = Math.max(0, m.wave - dt);
    if (m.hopT > 0) {
      m.hopT = Math.max(0, m.hopT - dt);
      m.hop = Math.sin((1 - m.hopT / 0.55) * Math.PI) * m.r1 * 0.55;
      if (m.hopT === 0) { m.hop = 0; m.sv += 1.7; puff(m.x, m.y, 7, 40, 0); }
    }
    if (!m.sparked && age > 1.5) {
      m.sparked = true; m.wave = 1.6; m.hopT = 0.55;
      puff(m.x, manTop(m), 14, 70, 0);
    }
    if (m.rest && !isHeld && age > 2.5) {
      m.next -= dt;
      if (m.next <= 0) {
        m.next = rnd(4, 9);
        var roll = Math.random();
        if (roll < 0.45) m.wave = 1.8;
        else if (roll < 0.7) { m.hopT = 0.55; m.sv -= 1.1; }
        else if (roll < 0.85) { m.tv += (Math.random() < 0.5 ? -1 : 1) * 1.4; puff(m.x, manTop(m), 6, 35, 0); }
        else m.sv -= 1.5;
      }
    }
  }
  /* 崩れるときに、腕・目・鼻・ボタン・マフラーが散らばる */
  function scatter(m, vx) {
    var headY = m.y - m.r1 * 2 - m.r2 * 0.65;
    function add(kind, x, y, size, color) {
      bits.push({ kind: kind, x: x, y: y, s: size, c: color, vx: (x - m.x) * rnd(2, 4) + vx * 0.2 + rnd(-60, 60), vy: rnd(-280, -100), rot: rnd(0, TAU), spin: rnd(-9, 9), life: rnd(1.4, 2.1) });
    }
    [-1, 1].forEach(function (d) {
      add('stick', m.x + d * m.r1 * 1.2, m.y - m.r1 * 1.8, m.r1, '#7a5230');
      add('dot', m.x + d * m.r2 * 0.36, headY, Math.max(1.6, m.r2 * 0.11), '#26313c');
    });
    add('nose', m.x, headY, m.r2, '#e8762b');
    add('dot', m.x, m.y - m.r1 * 0.55, Math.max(1.6, m.r1 * 0.1), '#26313c');
    add('dot', m.x, m.y - m.r1 * 1.05, Math.max(1.6, m.r1 * 0.1), '#26313c');
    add('scarf', m.x, headY + m.r2, m.r2, m.scarf);
    if (bits.length > 60) bits.splice(0, bits.length - 60);
  }
  function drawBits(dt) {
    for (var i = bits.length - 1; i >= 0; i--) {
      var p = bits[i];
      p.life -= dt;
      if (p.life <= 0) { bits.splice(i, 1); continue; }
      p.vy += 800 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.spin * dt;
      var g = groundAt(p.x);
      if (p.y > g && p.vy > 0 && p.y < g + 24) { p.y = g; p.vy *= -0.35; p.vx *= 0.6; p.spin *= 0.5; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 0.6);
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.strokeStyle = p.c; ctx.lineCap = 'round';
      ctx.beginPath();
      if (p.kind === 'stick') { ctx.lineWidth = Math.max(2, p.s * 0.11); ctx.moveTo(-p.s * 0.55, 0); ctx.lineTo(p.s * 0.55, 0); ctx.moveTo(p.s * 0.2, 0); ctx.lineTo(p.s * 0.45, -p.s * 0.3); ctx.stroke(); }
      else if (p.kind === 'nose') { ctx.moveTo(-p.s * 0.45, -p.s * 0.16); ctx.lineTo(p.s * 0.5, 0); ctx.lineTo(-p.s * 0.45, p.s * 0.16); ctx.closePath(); ctx.fill(); }
      else if (p.kind === 'scarf') { ctx.fillRect(-p.s, -p.s * 0.22, p.s * 2, p.s * 0.44); }
      else { ctx.arc(0, 0, p.s, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
  }
  function drawMan(m, t) {
    var age = Math.max(0, t - m.born), r1 = m.r1, r2 = m.r2;
    var breathe = Math.sin(t * 2.1 + m.seed) * 0.012;
    var sy = 1 - m.sq + breathe;
    var sway = Math.sin(t * 1.3 + m.seed) * 0.02 + (m.lean || 0) + m.tl;
    var wind = clamp((windBase + gustAt(m.x)) / 90, -1, 1);
    var gy = groundAt(m.x), air = m.hop + (m.lift || 0);
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.ellipse(m.x, gy + 2, r1 * 1.05 * clamp(1 - air / (r1 * 4), 0.6, 1), r1 * 0.24, 0, 0, TAU);
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.3)' : 'rgba(90,130,165,0.28)'; ctx.fill();
    ctx.save();
    ctx.translate(m.x, m.y - m.hop); ctx.rotate(sway); ctx.scale(1 / Math.sqrt(sy), sy);
    function ballShape(cx, cy, r) {
      var rg = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.15, cx, cy, r);
      rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.75, '#f2f8fc'); rg.addColorStop(1, '#c4d9ec');
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = rg; ctx.fill();
      ctx.strokeStyle = 'rgba(130,170,205,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    }
    /* 出現の順番: 胴 → 頭が乗る → 腕が伸びる → マフラー → 顔 → ボタン */
    var drop = clamp((age - 0.1) / 0.45, 0, 1);
    var headY = -r1 * 2 - r2 * 0.65 - (1 - drop * drop) * r2 * 1.4 - (drop >= 1 && age < 0.85 ? Math.sin((age - 0.55) / 0.3 * Math.PI) * r2 * 0.22 : 0);
    var headX = m.hx * drop;
    var arm = pop((age - 0.55) / 0.35);
    if (arm > 0.02) {
      ctx.strokeStyle = '#7a5230'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, r1 * 0.11);
      [-1, 1].forEach(function (dir) {
        var raise = Math.sin(t * 1.7 + m.seed + dir) * 0.05 + wind * dir * 0.05;
        if (m === held || m.fallOut) raise = -0.55 + Math.sin(t * 17 + dir * 1.6) * 0.4;
        else if (m.scared > 0) raise = -0.4;
        else if (m.wave > 0 && dir === 1) raise = -(0.55 + Math.sin(t * 11) * 0.3) * ease(m.wave / 0.3);
        else if (m.hopT > 0) raise = -0.5 * m.hop / (r1 * 0.55);
        ctx.save();
        ctx.translate(dir * r1 * 0.72, -r1 * 1.55); ctx.scale(dir * arm, arm); ctx.rotate(raise);
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(r1 * 1.03, -r1 * 0.5);
        ctx.moveTo(r1 * 0.75, -r1 * 0.36); ctx.lineTo(r1 * 0.98, -r1 * 0.84);
        ctx.moveTo(r1 * 0.58, -r1 * 0.28); ctx.lineTo(r1 * 0.41, -r1 * 0.68);
        ctx.stroke();
        ctx.restore();
      });
    }
    ballShape(0, -r1, r1);
    var btn = [pop((age - 1.3) / 0.2), pop((age - 1.15) / 0.2)];
    ctx.fillStyle = '#26313c';
    [0.55, 1.05].forEach(function (f, i) { if (btn[i] > 0.02) { ctx.beginPath(); ctx.arc(0, -r1 * f, Math.max(1.6, r1 * 0.1) * btn[i], 0, TAU); ctx.fill(); } });
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(m.look * 0.07 + clamp(-m.hv * 0.002, -0.15, 0.15));
    ballShape(0, 0, r2);
    /* マフラー: 端は風と移動でなびく */
    var sc = pop((age - 0.8) / 0.3);
    if (sc > 0.02) {
      var flow = clamp(wind * 0.7 + m.hx / r2, -1.1, 1.1) + Math.sin(t * 6 + m.seed) * 0.08;
      ctx.fillStyle = m.scarf;
      ctx.beginPath(); ctx.ellipse(0, r2 * 0.82, r2 * 0.98 * sc, r2 * 0.34 * sc, 0, 0, TAU); ctx.fill();
      ctx.save();
      ctx.translate(r2 * 0.6, r2 * 0.9); ctx.rotate(-flow * 0.8);
      ctx.fillRect(-r2 * 0.21, 0, r2 * 0.42, r1 * 0.85 * sc);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(-r2 * 0.21, r1 * 0.55 * sc, r2 * 0.42, r1 * 0.14 * sc);
      ctx.restore();
    }
    /* 顔: 視線の方向へ少し寄る */
    var fx = m.look * r2 * 0.2, eye = pop((age - 0.95) / 0.2), nose = pop((age - 1.05) / 0.3);
    var blink = (t + m.seed) % 4.2 < 0.13, happy = (m.wave > 0 || m.hopT > 0) && !m.scared;
    ctx.fillStyle = '#26313c'; ctx.strokeStyle = '#26313c'; ctx.lineWidth = Math.max(1.4, r2 * 0.09); ctx.lineCap = 'round';
    if (eye > 0.02) [-1, 1].forEach(function (dir) {
      var ex = fx + dir * r2 * 0.36, ey = -r2 * 0.18;
      ctx.beginPath();
      if (happy && !blink) { ctx.arc(ex, ey + r2 * 0.05, r2 * 0.14, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else if (blink && !m.scared) { ctx.moveTo(ex - r2 * 0.13, ey); ctx.lineTo(ex + r2 * 0.13, ey); ctx.stroke(); }
      else { ctx.arc(ex, ey, Math.max(1.6, r2 * (m.scared > 0 ? 0.15 : 0.11)) * eye, 0, TAU); ctx.fill(); }
    });
    if (age > 1.2) {
      ctx.beginPath();
      if (m.scared > 0) { ctx.arc(fx, r2 * 0.52, r2 * 0.14, 0, TAU); ctx.fill(); }
      else { ctx.arc(fx, r2 * 0.3, r2 * 0.3, Math.PI * 0.25, Math.PI * 0.75); ctx.stroke(); }
    }
    ctx.fillStyle = 'rgba(240,140,150,0.55)';
    if (eye > 0.02) [-1, 1].forEach(function (dir) { ctx.beginPath(); ctx.arc(fx + dir * r2 * 0.62, r2 * 0.2, r2 * 0.17 * eye, 0, TAU); ctx.fill(); });
    if (nose > 0.02) {
      ctx.fillStyle = '#e8762b';
      ctx.beginPath(); ctx.moveTo(fx, -r2 * 0.02); ctx.lineTo(fx + (r2 * 0.25 + m.look * r2 * 0.65) * nose, r2 * 0.14); ctx.lineTo(fx, r2 * 0.3); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }
  /* 重い端末では数を減らし、余裕が戻ったら少しずつ戻す */
  function adapt(raw) {
    if (!(raw > 0) || raw > 250) return;
    frameAvg += (raw - frameAvg) * 0.05;
    if (frameAvg > 24) { slowFor++; fastFor = 0; } else if (frameAvg < 17.5) { fastFor++; slowFor = 0; } else { slowFor = fastFor = 0; }
    if (slowFor > 90 && quality > 0.35) { quality = Math.max(0.35, quality * 0.85); slowFor = 0; syncCount(); }
    else if (fastFor > 240 && quality < 1) { quality = Math.min(1, quality * 1.08); fastFor = 0; syncCount(); }
  }

  function start() {
    if (!enabled || isReducedMotion() || document.hidden) { stop(); return false; }
    ensureCanvas();
    if (!ctx) return false;
    if (running) return true;
    running = true;
    last = 0;
    rafId = window.requestAnimationFrame(tick);
    return true;
  }
  function stop() {
    running = false;
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
    clear();
  }
  function setEnabled(v) {
    enabled = !!v;
    try { localStorage.setItem(KEY_ON, enabled ? '1' : '0'); } catch (e) {}
    if (enabled) start(); else stop();
    return enabled;
  }
  function setDensity(mode) {
    if (!SCALE[mode]) return density;
    density = mode;
    try { localStorage.setItem(KEY_DENSITY, mode); } catch (e) {}
    resize();
    return density;
  }

  window.addEventListener('resize', resize, { passive: true });
  function local(cx, cy) {
    var k = cr && cr.width ? W / cr.width : 1;
    return { x: (cx - (cr ? cr.left : 0)) * k, y: (cy - (cr ? cr.top : 0)) * k };
  }
  window.addEventListener('pointermove', function (e) {
    var p = local(e.clientX, e.clientY), now = e.timeStamp || 0, dtp = Math.max(8, now - ptr.at);
    if (ptr.at && dtp < 120 && ptr.x > -9000) {
      var vx = (p.x - ptr.x) / dtp * 1000, vy = (p.y - ptr.y) / dtp * 1000;
      ptr.vx += (clamp(vx, -2500, 2500) - ptr.vx) * 0.5;
      ptr.vy += (clamp(vy, -2500, 2500) - ptr.vy) * 0.5;
    }
    ptr.x = p.x; ptr.y = p.y; ptr.at = now;
    brush(p.x, p.y, Math.sqrt(ptr.vx * ptr.vx + ptr.vy * ptr.vy));
  }, { passive: true });
  window.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') { ptr.x = ptr.y = -9999; ptr.vx = ptr.vy = 0; } }, { passive: true });
  window.addEventListener('pointerout', function (e) { if (!e.relatedTarget) { ptr.x = ptr.y = -9999; } }, { passive: true });
  /* メッセージ一覧のスクロールで、雪が少しだけ揺れる */
  document.addEventListener('scroll', function (e) {
    var el = e.target;
    if (!running || !el || el.nodeType !== 1) return;
    var prev = el.__fmSnowTop == null ? el.scrollTop : el.__fmSnowTop;
    el.__fmSnowTop = el.scrollTop;
    scrollKick = clamp(scrollKick - (el.scrollTop - prev) * 6, -260, 260);
  }, { capture: true, passive: true });
  document.addEventListener('submit', function (e) {
    var input = document.getElementById('messageInput');
    if (!running || !e.target || e.target.id !== 'composerForm' || !input || !input.value.trim()) return;
    var r = (e.submitter || e.target).getBoundingClientRect(), p = local(r.left + r.width / 2, r.top);
    puff(p.x, p.y, 26, 150, 0);
    if (surf) for (var i = 0; i < cap.length; i++) cap[i] *= 0.7;
  }, true);

  window.addEventListener('pointerdown', function (e) {
    if (!running || held || pending || (e.button != null && e.button !== 0)) return;
    var p = local(e.clientX, e.clientY);
    /* 入力欄などの操作は奪わない。ただし積雪の上（入力欄より上）では、真下のハンドル等のボタンに阻まれず雪を掴める */
    var tg = e.target;
    if (tg && tg.closest && tg.closest('input,textarea,select,[contenteditable]')) return;
    if (tg && tg.closest && tg.closest('button,a,label,summary,[role="button"]') && !grabbable(p.x, p.y)) return;
    var toyHit = hitToy(p.x, p.y, e.pointerType === 'touch' ? 18 : 8);
    if (toyHit) { held = toyHit; held.rest = false; held.vx = held.vy = 0; held.stackTarget = null; if (!held.man) { held.grabDx = held.x - p.x; held.grabDy = held.y - p.y; if (!held.surface) held.surface = surfaceAt(held.x, held.y, held.r); } if (held.man) { held.targetX = held.x; held.targetLift = 0; } }
    else if (grabbable(p.x, p.y)) {
      /* 触れただけでは玉にしない。横に引きずって雪を集めて初めて小さな塊になる */
      pending = { id: e.pointerId, x: p.x, y: p.y, touch: e.pointerType === 'touch', surface: surf && p.y < surf.y + 8 ? 'cap' : 'floor' };
    } else return;
    
    cursorSet = true;
    holdId = e.pointerId;
    hold.x = p.x; hold.y = p.y; hold.vx = hold.vy = 0; hold.at = e.timeStamp || 0;
    if (held && held.man) { held.sv += 1.2; held.scared = 0.5; held.hopT = held.hop = 0; held.grabDx = held.x - p.x; }
    e.preventDefault(); e.stopPropagation();
  }, { capture: true, passive: false });
  window.addEventListener('pointermove', function (e) {
    if ((held || pending) && e.pointerId !== holdId) return;
    var p = local(e.clientX, e.clientY);
    if (held || pending) {
      /* タッチの投げ速度は掴んでいる指で測る（ptr は指を離すと先にリセットされる） */
      var now = e.timeStamp || 0, el = Math.max(8, now - hold.at);
      hold.vx += (clamp((p.x - hold.x) / el * 1000, -2500, 2500) - hold.vx) * 0.5;
      hold.vy += (clamp((p.y - hold.y) / el * 1000, -2500, 2500) - hold.vy) * 0.5;
      hold.x = p.x; hold.y = p.y; hold.at = now;
    }
    if (!held && pending) {
      var pdx = p.x - pending.x, pdy = p.y - pending.y, dist = Math.sqrt(pdx * pdx + pdy * pdy);
      if (dist > (pending.touch ? 22 : 16) && Math.abs(pdx) > Math.abs(pdy) * 0.6) {
        var r0 = 10 + Math.min(4, dist * 0.06);
        scoop(p.x, 2.2);
        held = { x: p.x, y: Math.min(p.y, groundAt(p.x) - r0), r: r0, vx: 0, vy: 0, rot: 0, rest: false, born: 0, surface: pending.surface, grabDx: 0, grabDy: 0, stackTarget: null };
        balls.push(held); trimToys();
        puff(p.x, groundAt(p.x), 6, 40, 0);
        pending = null;
      } else if (dist > 46) { pending = null; return; }
      else { e.preventDefault(); return; }
    }
    if (!held) {
      var can = running && grabbable(p.x, p.y);
      if (can) { cursorSet = true; }
      else if (cursorSet && document.body && (document.body.style.cursor === 'grab' || document.body.style.cursor === 'grabbing')) { document.body.style.cursor = ''; cursorSet = false; }
      return;
    }
    var dx = p.x - held.x, g = groundAt(p.x);
    if (!held.man) {
      held.x = clamp(p.x + (held.grabDx || 0), -held.r, W + held.r);
      var edge = held.surface === 'cap' ? beyondCapEdge(held.x) : (held.x <= 2 ? -1 : held.x >= W - 2 ? 1 : 0);
      /* 積雪の上を転がすと雪玉が育つ。端を越えたら、支えを失って落下して消える。 */
      if (!edge && p.y + (held.grabDy || 0) > g - held.r * 2.4 && Math.abs(dx) > 0.5) {
        held.r = Math.min(27.5, held.r + Math.abs(dx) * 0.03);
        scoop(p.x, Math.abs(dx) * 0.03);
        held.y = g - held.r;
      } else if (edge) {
        var over = edge < 0 ? (surf && held.surface === 'cap' ? surf.x + 2 - held.x : 2 - held.x) : (surf && held.surface === 'cap' ? held.x - (surf.x + surf.w - 2) : held.x - (W - 2));
        held.y = Math.max(p.y, (surf && held.surface === 'cap' ? surf.y : H) - held.r + Math.min(held.r, over * 0.7));
        if (over > held.r * 0.55) { var falling = held; held = null; dropOut(falling, edge); }
      } else held.y = p.y + (held.grabDy || 0);
      if (held) {
        /* 休んでいる玉の上へ運んだら、吸い付くように中心へ寄せて重ねやすくする */
        held.stackTarget = null;
        for (var si = 0; si < balls.length; si++) {
          var so = balls[si];
          if (so === held || !so.rest || so.fallOut) continue;
          if (Math.abs(held.x - so.x) < (held.r + so.r) * 0.95 && held.y + held.r < so.y + so.r * 0.45 && held.y < so.y) {
            held.stackTarget = so;
            held.x += (so.x - held.x) * 0.4;
            held.y += ((so.y - so.r - held.r * 0.82) - held.y) * 0.4;
            break;
          }
        }
        held.rot += dx / held.r;
      }
    } else {
      /* 雪だるまは持ち上げ切らず、地面を少し滑らせるように動かせる。 */
      var lo = held.surface === 'cap' && surf ? surf.x + held.r1 * 0.55 : held.r1;
      var hi = held.surface === 'cap' && surf ? surf.x + surf.w - held.r1 * 0.55 : W - held.r1;
      held.targetX = clamp(p.x + (held.grabDx || 0), lo, hi);
      held.targetLift = clamp(groundAt(held.x) - (p.y + held.r1), 0, 20);
    }
    e.preventDefault();
  }, { passive: false });
  window.addEventListener('touchstart', function (e) { if (held && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  window.addEventListener('touchmove', function (e) { if (held && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  function releaseToy(e) {
    if (pending && (!e || e.pointerId === holdId)) { pending = null; if (document.body) document.body.style.cursor = ''; cursorSet = false; return; }
    if (!held || (e && e.pointerId !== holdId)) return;
    /* 止めてから離した・中断された場合は投げない */
    var still = !e || e.type === 'pointercancel' || (e.timeStamp || 0) - hold.at > 120;
    var vx = still ? 0 : hold.vx, vy = still ? 0 : hold.vy;
    if (!held.man) {
      var so2 = held.stackTarget;
      if (so2 && balls.indexOf(so2) >= 0 && so2.rest && Math.abs(held.x - so2.x) < (held.r + so2.r) * 0.95 && held.y + held.r < so2.y + so2.r * 0.6 && held.y < so2.y) {
        var headBall = held; held = null; makeSnowman(so2, headBall);
        if (document.body) document.body.style.cursor = ''; cursorSet = false; return;
      }
      var edge = held.surface === 'cap' ? beyondCapEdge(held.x) : (held.x <= 2 ? -1 : held.x >= W - 2 ? 1 : 0);
      if (edge) { var falling = held; held = null; dropOut(falling, edge); if (document.body) document.body.style.cursor = ''; cursorSet = false; return; }
    } else if ((held.lift || 0) < 24) {
      held.rest = true; held.vx = clamp(vx * 0.28, -190, 190); held.sv += 1; held.vy = 0; held.targetX = null; held.targetLift = 0;
      held = null; if (document.body) document.body.style.cursor = ''; cursorSet = false; return;
    }
    held.vx = clamp(vx, -1350, 1350);
    held.vy = clamp(vy, -1200, 900);
    if (Math.abs(held.vx) + Math.abs(held.vy) < 90 && Math.abs((held.man ? held.y : held.y + held.r) - groundAt(held.x)) < 26) {
      held.rest = true; held.vx = held.vy = 0; if (!held.man) held.surface = surfaceAt(held.x, held.y, held.r);
      if (held.man) held.y = groundAt(held.x); else held.y = groundAt(held.x) - held.r;
    }
    held = null;
    if (document.body) document.body.style.cursor = '';
    cursorSet = false;
  }
  window.addEventListener('pointerup', releaseToy, { passive: true });
  window.addEventListener('pointercancel', releaseToy, { passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (isReducedMotion()) stop(); else start(); });
  try {
    new MutationObserver(function () { if (isReducedMotion()) stop(); else start(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  } catch (e) {}

  window.__fmSnow = {
    version: 9,
    start: start, stop: stop,
    burst: function (x, y) { if (running) puff(x, y, 26, 150, 0); },
    gust: function (power) { gust.dur = 4; gust.t = 0; gust.power = clamp(Number(power) || 70, 10, 140); gust.dir = 1; gust.front = -W * 0.3; },
    setEnabled: setEnabled, setDensity: setDensity,
    getDensity: function () { return density; },
    getQuality: function () { return quality * budget; },
    isEnabled: function () { return enabled; },
    isRunning: function () { return running; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
