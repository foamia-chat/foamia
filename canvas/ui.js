/* 新レイアウト: パネルのタブ化と、SVGアイコンの道具メニュー */
(() => {
  const $ = id => document.getElementById(id);
  const bar = $('ux-bar'), panel = $('rightpanel');
  if (!bar || !panel) return;
  const P = {
    '色': 'M12 3a9 9 0 1 0 0 18c2 0 1-3 3-3h3a3 3 0 0 0 3-3c0-7-4-12-9-12ZM7 11h.01M10 7h.01M15 7h.01',
    'ブラシ': 'M20 4 9 15M9 15c-3 0-3 4-6 5 4 2 8 0 8-3Z',
    'レイヤー': 'm12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
    'ナビ': 'M3 5h18v14H3Zm5 4h8v6H8Z',
    '入力': 'M4 20l4-1L19 8l-3-3L5 16ZM14 7l3 3',
    '検索': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
    '道具': 'M4 4h6v6H4Zm10 0h6v6h-6ZM4 14h6v6H4Zm10 0h6v6h-6Z',
    '定規': 'M3 16 16 3l5 5L8 21ZM7 12l2 2m1-5 2 2m1-5 2 2',
    'ぼかし': 'M12 3s7 7 7 11a7 7 0 0 1-14 0c0-4 7-11 7-11Z',
    '反転': 'M12 3v18M9 7 3 17h6Zm6 0 6 10h-6Z',
    '録画': 'M3 6h12v12H3Zm12 5 6-4v10l-6-4',
    'PSD': 'M12 3v12m-5-5 5 5 5-5M4 20h16',
    '参照': 'M3 5h18v14H3Zm0 11 6-5 5 4 3-3 4 4M16 9h.01',
    '文字': 'M5 6V4h14v2M12 4v16M9 20h6',
    '加工': 'M4 7h10m4 0h2M4 17h2m4 0h10M16 5v4M8 15v4'
  };
  const icon = (btn, name) => { btn.innerHTML = `<svg class="ui-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name] || P['道具']}"/></svg><span>${name}</span>`; btn.classList.add('ui-ic'); };
  const make = (tag, props) => Object.assign(document.createElement(tag), props);

  const tabs = make('nav', { id: 'ui-tabs' });
  const secs = [['secColor', '色'], ['secBrush', 'ブラシ'], ['secLayer', 'レイヤー'], ['secNavi', 'ナビ'], ['secInput', '入力']].filter(s => $(s[0]));
  let current = null;
  const show = id => {
    current = id;
    document.body.classList.toggle('ui-nopanel', !id);
    secs.forEach(([s], i) => { $(s).classList.toggle('ux-hidden', s !== id); tabs.children[i].setAttribute('aria-pressed', s === id); });
    dispatchEvent(new Event('resize'));
  };
  for (const [id, name] of secs) {
    const b = make('button', { type: 'button', title: name, onclick: () => show(current === id ? null : id) });
    icon(b, name);
    tabs.append(b);
  }
  document.body.append(tabs);
  $('btnPanelToggle')?.addEventListener('click', e => { e.stopImmediatePropagation(); show(current ? null : 'secColor'); }, true);

  const menu = make('div', { id: 'ui-menu', hidden: true });
  const [search, ...tools] = bar.querySelectorAll('button');
  for (const b of tools) { icon(b, b.textContent.trim()); menu.append(b); }
  menu.addEventListener('click', () => { menu.hidden = true; });
  icon(search, '検索');
  const open = make('button', { type: 'button', title: '道具', onclick: () => { menu.hidden = !menu.hidden; } });
  icon(open, '道具');
  bar.append(open);
  document.body.append(menu);
  addEventListener('pointerdown', e => { if (!menu.contains(e.target) && !open.contains(e.target)) menu.hidden = true; }, true);
  show(innerWidth > 900 ? 'secColor' : null);

  // 上部メニューと戻るリンクも SVG にする
  Object.assign(P, { ファイル: 'M6 3h8l4 4v14H6Zm8 0v4h4', 編集: P['入力'], 表示: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', ヘルプ: 'M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 4h.01', 戻る: 'M15 5l-7 7 7 7' });
  for (const [id, name] of [['mFile', 'ファイル'], ['mEdit', '編集'], ['mView', '表示'], ['mHelp', 'ヘルプ']]) {
    const m = $(id);
    if (!m) continue;
    m.title = name; m.setAttribute('aria-label', name);
    icon(m, name); m.classList.replace('ui-ic', 'ui-m');
  }
  const back = make('a', { id: 'ui-back', href: '/c', title: 'チャットへ戻る' });
  back.href = $('backToChat')?.getAttribute('href') || '/c';
  if ($('backToChat')?.tagName !== 'A') back.onclick = e => { e.preventDefault(); $('backToChat')?.click(); };
  back.innerHTML = `<svg class="ui-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P['戻る']}"/></svg>`;
  $('topbar')?.prepend(back);
  // 本体側で開いた直後に閉じてしまうため、押す前の状態を見て開閉する
  const brushBtn = $('btnBrushTool'), pop = $('brushPop');
  if (brushBtn && pop) {
    let was = false;
    brushBtn.addEventListener('click', () => { was = pop.classList.contains('open'); }, true);
    brushBtn.addEventListener('click', () => queueMicrotask(() => setTimeout(() => pop.classList.toggle('open', !was), 0)));
  }
  setTimeout(() => { $('zFit')?.click(); zoomCenter(.84); }, 100);
})();

/* よく使う操作: 戻す/やり直し、消しゴム切替、最近の色、太さの数値と実寸プレビュー、左利き配置 */
(() => {
  const $ = id => document.getElementById(id);
  const bar = $('ux-bar');
  if (!bar) return;
  const make = (tag, props) => Object.assign(document.createElement(tag), props);
  const svg = d => `<svg class="ui-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const button = (id, name, d, onclick) => make('button', { id, type: 'button', title: name, className: 'ui-ic', innerHTML: svg(d) + `<span>${name}</span>`, onclick });

  let pen = ui.brush === 'eraser' ? 'pen' : ui.brush;
  const pick = brush => { setTool('brush'); document.querySelector(`.bp-item[data-brush="${brush}"]`)?.click(); $('brushPop')?.classList.remove('open'); };
  const eraser = button('ui-eraser', '消しゴム', 'm4 15 9-10 7 7-8 8H8Zm5-5 7 7M12 20h9', e => {
    e.stopPropagation();
    if (ui.tool === 'brush' && ui.brush === 'eraser') pick(pen);
    else { if (ui.brush !== 'eraser') pen = ui.brush; pick('eraser'); }
  });
  const colors = make('div', { id: 'ui-colors' });
  const recent = $('palRecent');
  const drawColors = () => colors.replaceChildren(...[...(recent?.children || [])].slice(0, 5).map(src => {
    const b = make('button', { type: 'button', title: '最近使った色', onclick: () => src.click() });
    b.style.background = getComputedStyle(src).backgroundColor;
    return b;
  }));
  if (recent) new MutationObserver(drawColors).observe(recent, { childList: true });
  drawColors();
  bar.prepend(
    button('ui-undo', '戻す', 'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6', () => $('btnUndo').click()),
    button('ui-redo', 'やり直し', 'm15 7 5 5-5 5m5-5H10a6 6 0 0 0-6 6', () => $('btnRedo').click()),
    eraser, colors
  );

  // 太さ・濃さ: 数値表示と、画面上の実寸プレビュー
  const dot = make('div', { id: 'ui-dot', hidden: true });
  document.body.append(dot);
  const [size, opacity] = bar.querySelectorAll('input[type=range]');
  const labels = [...bar.querySelectorAll(':scope > span')];
  let timer;
  const sync = () => {
    if (labels[0]) labels[0].textContent = `太さ ${Math.round(ui.size)}`;
    if (labels[1]) labels[1].textContent = `濃さ ${Math.round(ui.opacity * 100)}%`;
    eraser.setAttribute('aria-pressed', ui.tool === 'brush' && ui.brush === 'eraser');
  };
  const preview = () => {
    sync();
    const px = Math.max(3, ui.size * view.scale);
    Object.assign(dot.style, { width: px + 'px', height: px + 'px', opacity: Math.max(.15, ui.opacity) });
    dot.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { dot.hidden = true; }, 700);
  };
  size?.addEventListener('input', preview);
  opacity?.addEventListener('input', preview);
  setInterval(sync, 300);
  sync();

  // 左利き配置
  const KEY = 'fc-ui-left';
  const flip = on => { document.body.classList.toggle('ui-lefty', on); try { localStorage.setItem(KEY, on ? '1' : ''); } catch {} };
  try { flip(!!localStorage.getItem(KEY)); } catch {}
  $('ui-menu')?.append(button('ui-hand', '左右入替', 'M7 7h13l-3-3M17 17H4l3 3', () => flip(!document.body.classList.contains('ui-lefty'))));
  $('ui-menu')?.append(button('ui-full', '全画面表示', 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5', () => document.body.classList.toggle('ux-focus')));
})();

/* 描き味: 描画中はUIを透かして下まで描ける / 筆圧の硬さ / 手ブレ補正 / 太さの定番 */
(() => {
  const $ = id => document.getElementById(id);
  const menu = $('ui-menu'), bar = $('ux-bar');
  if (!menu || !bar) return;
  const make = (tag, props, kids = []) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // 筆圧カーブ: 1未満は軽い力で太く、1より大きいと強く押すまで細い
  let curve = load('fc-curve', 1);
  const shape = pr => pr > 0 && pr < 1 ? Math.pow(pr, curve) : pr;
  const begin = window.beginStroke, move = window.moveStroke, end = window.endStroke;
  const busy = on => document.body.classList.toggle('ui-drawing', on);
  window.beginStroke = (x, y, pr, ...rest) => { busy(true); return begin(x, y, shape(pr), ...rest); };
  window.moveStroke = (x, y, pr, ...rest) => move(x, y, shape(pr), ...rest);
  window.endStroke = (...args) => { busy(false); return end(...args); };
  for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, () => busy(false));

  const choices = (title, list, current, apply) => {
    const row = make('div', { className: 'ui-row' });
    for (const [name, value] of list) {
      const b = make('button', { type: 'button', textContent: name, onclick: () => { apply(value); [...row.children].forEach(c => c.setAttribute('aria-pressed', c === b)); } });
      b.setAttribute('aria-pressed', value === current);
      row.append(b);
    }
    return make('div', {}, [make('p', { textContent: title }), row]);
  };
  const slide = (id, v) => { const s = $(id); s.value = v; s.dispatchEvent(new Event('input', { bubbles: true })); };
  const feel = make('div', { id: 'ui-feel', hidden: true }, [
    choices('筆圧', [['やわらかい', .6], ['標準', 1], ['かため', 1.7]], curve, v => { curve = v; keep('fc-curve', v); }),
    choices('手ブレ補正', [['なし', 0], ['弱', 4], ['中', 10], ['強', 20]], +$('slStab').value, v => slide('slStab', v)),
    choices('太さ', [['3', 3], ['8', 8], ['16', 16], ['40', 40], ['100', 100]], null, v => slide('slSize', v))
  ]);
  const open = make('button', { type: 'button', title: '描き味', className: 'ui-ic', innerHTML: '<svg class="ui-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17c4-10 6 4 10-3s4-7 8-8"/></svg><span>描き味</span>', onclick: () => { menu.hidden = true; feel.hidden = !feel.hidden; } });
  bar.insertBefore(open, bar.lastElementChild);
  document.body.append(feel);
  addEventListener('pointerdown', e => { if (!feel.contains(e.target) && !open.contains(e.target)) feel.hidden = true; }, true);
})();
