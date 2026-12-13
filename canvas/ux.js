/* Canvas の操作補助: クイックバー / コマンド検索 (Ctrl+K) / 集中モード (\) / パネルの出し分け */
(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const stage = $('stage');
  if (!stage) return;

  const focus = () => { document.body.classList.toggle('ux-focus'); dispatchEvent(new Event('resize')); };
  const exit = el('button', { id: 'ux-exit', type: 'button', textContent: 'パネルを表示', onclick: focus });

  const pal = el('dialog', { id: 'ux-pal' });
  const q = el('input', { type: 'search', placeholder: '操作を検索（ブラシ、書き出し、レイヤー…）' });
  const list = el('ul');
  pal.append(q, list);
  const commands = () => {
    const out = [['集中モードを切り替え', focus]];
    document.querySelectorAll('.railbtn, #topactions button, #lyToolbar button, #zoomPill button, #ui-menu button').forEach(b => {
      const name = (b.title || b.getAttribute('aria-label') || b.textContent).trim();
      if (name) out.push([name, () => b.click()]);
    });
    return out;
  };
  const render = () => {
    const word = q.value.trim().toLowerCase();
    list.replaceChildren(...commands().filter(c => c[0].toLowerCase().includes(word)).map(([name, run]) => {
      const li = el('li');
      li.append(el('button', { type: 'button', textContent: name, onclick: () => { pal.close(); run(); } }));
      return li;
    }));
  };
  const open = () => { q.value = ''; render(); pal.showModal(); };
  q.oninput = render;
  q.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); list.querySelector('button')?.click(); } };
  pal.onkeydown = e => e.stopPropagation();

  const bar = el('div', { id: 'ux-bar' });
  for (const [id, label] of [['slSize', '太さ'], ['slOpacity', '濃さ']]) {
    const src = $(id);
    if (!src) continue;
    const s = el('input', { type: 'range', min: src.min, max: src.max, step: src.step, value: src.value });
    s.setAttribute('aria-label', label);
    s.oninput = () => { src.value = s.value; src.dispatchEvent(new Event('input', { bubbles: true })); };
    const sync = () => { s.value = src.value; };
    bar.addEventListener('pointerenter', sync);
    s.addEventListener('pointerdown', sync);
    setInterval(() => { if (document.activeElement !== s) sync(); }, 500);
    bar.append(el('span', { textContent: label }), s);
  }
  bar.append(el('button', { type: 'button', textContent: '⌕', title: '操作を検索 (Ctrl+K)', onclick: open }));
  bar.addEventListener('pointerdown', e => e.stopPropagation());
  stage.append(bar);
  document.body.append(pal, exit);

  const panel = $('rightpanel');
  if (panel) {
    const chips = el('div', { id: 'ux-chips' });
    for (const [id, label] of [['secColor', '色'], ['secBrush', 'ブラシ'], ['secInput', '入力'], ['secNavi', 'ナビ'], ['secLayer', 'レイヤー']]) {
      const sec = $(id);
      if (!sec) continue;
      const b = el('button', { type: 'button', textContent: label });
      const set = on => { sec.classList.toggle('ux-hidden', !on); b.setAttribute('aria-pressed', on); store.set('fc-ux-' + id, on ? '1' : '0'); };
      b.onclick = () => set(sec.classList.contains('ux-hidden'));
      set(store.get('fc-ux-' + id) !== '0');
      chips.append(b);
    }
    panel.prepend(chips);
  }

  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopImmediatePropagation(); if (!pal.open) open(); }
    else if (e.key === '\\' && !pal.open && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) focus();
  }, true);
})();
