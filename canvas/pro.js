/* 定規 / 入り / ぼかし / 反転チェック / タイムラプス / PSD書き出し */
(() => {
  const bar = document.getElementById('ux-bar');
  if (!bar) return;
  const el = (tag, props, kids = []) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (text, onclick, title) => el('button', { type: 'button', textContent: text, onclick, title: title || text });
  const win = (title, kids) => {
    const box = el('div', { className: 'ux-win' });
    box.append(el('div', { className: 'ux-head' }, [el('span', { textContent: title }), btn('×', () => box.remove(), '閉じる')]), ...kids);
    box.onkeydown = e => e.stopPropagation();
    document.body.append(box);
    return box;
  };
  const save = (blob, name) => { const a = el('a', { href: URL.createObjectURL(blob), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
  const flat = () => { const c = el('canvas', { width: doc.w, height: doc.h }); compositeInto(c.getContext('2d')); return c; };

  /* --- 定規と「入り」: 本体の線の開始・移動を包んで座標と筆圧を調整する --- */
  const R = { mode: 'off', angle: 0, taper: 0 };
  let start = null, dir = null, travelled = 0, last = null;
  const along = (x, y, ux, uy) => { const t = (x - start.x) * ux + (y - start.y) * uy; return [start.x + ux * t, start.y + uy * t]; };
  const unit = (x, y) => { const d = Math.hypot(x, y) || 1; return [x / d, y / d]; };
  const snap = (x, y) => {
    if (R.mode === 'off') return [x, y];
    const cx = doc.w / 2, cy = doc.h / 2;
    if (R.mode === 'circle') {
      const r = Math.hypot(start.x - cx, start.y - cy), [ux, uy] = unit(x - cx, y - cy);
      return [cx + ux * r, cy + uy * r];
    }
    if (R.mode === 'parallel') { const a = R.angle * Math.PI / 180; return along(x, y, Math.cos(a), Math.sin(a)); }
    if (R.mode === 'radial') return along(x, y, ...unit(start.x - cx, start.y - cy));
    // straight: 描き始めの向きで直線を決める
    if (!dir) { if (Math.hypot(x - start.x, y - start.y) < 8) return [start.x, start.y]; dir = unit(x - start.x, y - start.y); }
    return along(x, y, ...dir);
  };
  const taper = pr => R.taper ? pr * Math.min(1, .15 + travelled / R.taper) : pr;
  const begin = window.beginStroke, move = window.moveStroke;
  window.beginStroke = (x, y, pr, sample, options) => {
    start = last = { x, y }; dir = null; travelled = 0;
    return begin(x, y, ui.tool === 'brush' ? taper(pr) : pr, sample, options);
  };
  window.moveStroke = (x, y, pr, sample) => {
    if (ui.tool !== 'brush' || !start) return move(x, y, pr, sample);
    const [sx, sy] = snap(x, y);
    travelled += Math.hypot(sx - last.x, sy - last.y); last = { x: sx, y: sy };
    return move(sx, sy, taper(pr), sample);
  };
  const rulers = () => {
    const mode = el('select', {}, [['off', 'なし'], ['straight', '直線'], ['parallel', '平行線'], ['radial', '集中線（中心へ）'], ['circle', '同心円']].map(([value, textContent]) => el('option', { value, textContent })));
    mode.value = R.mode; mode.onchange = () => { R.mode = mode.value; };
    const angle = el('input', { type: 'number', value: R.angle, min: -180, max: 180 });
    angle.oninput = () => { R.angle = +angle.value || 0; };
    const t = el('input', { type: 'range', min: 0, max: 300, value: R.taper });
    t.oninput = () => { R.taper = +t.value; };
    win('定規と入り', [el('label', {}, ['定規 ', mode]), el('label', {}, ['平行線の角度 ', angle]), el('label', {}, ['入りの長さ（筆圧で太さON時） ', t])]);
  };

  /* --- ガウス風ぼかし (3回の箱ぼかし。Safari でも動く) --- */
  const boxPass = (src, out, w, h, r, step, line, lines, len) => {
    for (let l = 0; l < lines; l++) for (let c = 0; c < 4; c++) {
      const base = l * line + c;
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += src[base + Math.max(0, Math.min(len - 1, i)) * step];
      for (let i = 0; i < len; i++) {
        out[base + i * step] = sum / (2 * r + 1);
        sum += src[base + Math.min(len - 1, i + r + 1) * step] - src[base + Math.max(0, i - r) * step];
      }
    }
  };
  const blur = r => {
    const L = activeLayer();
    if (!L || !L.visible) { toast('表示中のレイヤーを選んでください', 'bad'); return; }
    const w = doc.w, h = doc.h, before = L.ctx.getImageData(0, 0, w, h);
    let a = new Float32Array(before.data), b = new Float32Array(a.length);
    for (let i = 0; i < a.length; i += 4) for (let c = 0; c < 3; c++) a[i + c] *= a[i + 3] / 255;
    for (let n = 0; n < 3; n++) { boxPass(a, b, w, h, r, 4, w * 4, h, w); boxPass(b, a, w, h, r, w * 4, 4, w, h); }
    const out = new ImageData(w, h);
    for (let i = 0; i < a.length; i += 4) { const al = a[i + 3]; for (let c = 0; c < 3; c++) out.data[i + c] = al ? a[i + c] * 255 / al : 0; out.data[i + 3] = al; }
    L.ctx.putImageData(out, 0, 0);
    pushHistory({ t: 'px', layerId: L.id, before, x: 0, y: 0 });
    markDirty(); updateThumb(L); requestRender();
  };
  const blurWin = () => win('ぼかし（レイヤー全体）', [btn('弱', () => blur(2)), btn('中', () => blur(6)), btn('強', () => blur(16))]);

  /* --- 反転チェック: デッサンの狂いを確認する --- */
  const mirror = () => {
    const view = el('canvas', { className: 'ux-ref' });
    const box = win('左右反転チェック', [view]);
    const draw = () => {
      if (!box.isConnected) return;
      const k = Math.min(1, 700 / Math.max(doc.w, doc.h));
      view.width = doc.w * k; view.height = doc.h * k;
      const c = view.getContext('2d');
      c.fillStyle = '#fff'; c.fillRect(0, 0, view.width, view.height);
      c.translate(view.width, 0); c.scale(-1, 1); c.drawImage(flat(), 0, 0, view.width, view.height);
      setTimeout(draw, 700);
    };
    draw();
  };

  /* --- タイムラプス: 1筆ごとにコマを記録し、動画にする --- */
  let frames = [], recording = false;
  const capture = async () => {
    if (!recording || frames.length >= 600) return;
    const k = Math.min(1, 720 / Math.max(doc.w, doc.h));
    frames.push(await createImageBitmap(flat(), { resizeWidth: Math.round(doc.w * k), resizeHeight: Math.round(doc.h * k) }));
  };
  const end = window.endStroke;
  window.endStroke = (...args) => { const had = !!stroke; const out = end(...args); if (had) capture(); return out; };
  const exportMovie = async () => {
    if (!frames.length || !window.MediaRecorder) { toast('記録がないか、この端末は動画の書き出しに対応していません', 'bad'); return; }
    const c = el('canvas', { width: frames[0].width, height: frames[0].height }), g = c.getContext('2d');
    const rec = new MediaRecorder(c.captureStream(30)), parts = [];
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => save(new Blob(parts, { type: rec.mimeType }), 'timelapse.' + (rec.mimeType.includes('mp4') ? 'mp4' : 'webm'));
    rec.start();
    for (const f of frames) { g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(f, 0, 0, c.width, c.height); await new Promise(r => setTimeout(r, 80)); }
    rec.stop();
  };
  const timelapse = () => {
    const toggle = btn(recording ? '記録を止める' : '記録を始める', () => { recording = !recording; toggle.textContent = recording ? '記録を止める' : '記録を始める'; capture(); });
    win('タイムラプス', [toggle, btn('動画を書き出す', exportMovie), btn('記録を消す', () => { frames = []; })]);
  };

  /* --- PSD 書き出し (レイヤー・不透明度・合成モード・クリッピングを保持) --- */
  const BLEND = { multiply: 'mul ', screen: 'scrn', overlay: 'over', darken: 'dark', lighten: 'lite', 'color-dodge': 'div ', 'color-burn': 'idiv', 'hard-light': 'hLit', 'soft-light': 'sLit', difference: 'diff', exclusion: 'smud', hue: 'hue ', saturation: 'sat ', color: 'colr', luminosity: 'lum ', lighter: 'lddg' };
  const be = (n, size) => Uint8Array.from({ length: size }, (_, i) => (n >>> (8 * (size - 1 - i))) & 255);
  const str = s => Uint8Array.from(s, ch => ch.charCodeAt(0));
  const join = list => { const out = new Uint8Array(list.reduce((n, p) => n + p.length, 0)); let o = 0; for (const p of list) { out.set(p, o); o += p.length; } return out; };
  const plane = (data, c) => { const out = new Uint8Array(data.length / 4); for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + c]; return out; };
  const psd = () => {
    const w = doc.w, h = doc.h, records = [], pixels = [];
    for (const L of layers) {
      const d = L.ctx.getImageData(0, 0, w, h).data, name = String(L.name || 'Layer').slice(0, 120);
      const uni = join([be(name.length, 4), ...Array.from({ length: name.length }, (_, i) => be(name.charCodeAt(i), 2))]);
      const pad = new Uint8Array((4 - uni.length % 4) % 4);
      const extra = join([be(0, 4), be(0, 4), be(0, 4), str('8BIMluni'), be(uni.length + pad.length, 4), uni, pad]);
      records.push(be(0, 4), be(0, 4), be(h, 4), be(w, 4), be(4, 2));
      for (const id of [0, 1, 2, -1]) records.push(be(id, 2), be(2 + w * h, 4));
      records.push(str('8BIM' + (BLEND[L.blend] || 'norm')), Uint8Array.of(Math.round(L.opacity * 255), L.clip ? 1 : 0, L.visible ? 0 : 2, 0), be(extra.length, 4), extra);
      for (const c of [0, 1, 2, 3]) pixels.push(be(0, 2), plane(d, c));
    }
    let info = join([be(layers.length, 2), ...records, ...pixels]);
    if (info.length % 2) info = join([info, be(0, 1)]);
    const all = flat().getContext('2d').getImageData(0, 0, w, h).data;
    save(new Blob([str('8BPS'), be(1, 2), new Uint8Array(6), be(4, 2), be(h, 4), be(w, 4), be(8, 2), be(3, 2), be(0, 4), be(0, 4),
      be(info.length + 8, 4), be(info.length, 4), info, be(0, 4), be(0, 2), ...[0, 1, 2, 3].map(c => plane(all, c))]), 'foamia.psd');
  };

  bar.append(btn('定規', rulers, '定規と入り'), btn('ぼかし', blurWin), btn('反転', mirror, '左右反転チェック'), btn('録画', timelapse, 'タイムラプス'), btn('PSD', psd, 'PSDで書き出し'));
})();
