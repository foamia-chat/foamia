/* 参照ウィンドウ / テキスト / 色調加工。本体のグローバル関数を使う。 */
(() => {
  const bar = document.getElementById('ux-bar');
  if (!bar) return;
  const el = (tag, props, kids = []) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (text, onclick, title) => el('button', { type: 'button', textContent: text, onclick, title: title || text });
  const win = (title, kids) => {
    const box = el('div', { className: 'ux-win' });
    const head = el('div', { className: 'ux-head' }, [el('span', { textContent: title }), btn('×', () => box.remove(), '閉じる')]);
    head.onpointerdown = e => {
      if (e.target.tagName === 'BUTTON') return;
      const dx = e.clientX - box.offsetLeft, dy = e.clientY - box.offsetTop;
      head.setPointerCapture(e.pointerId);
      head.onpointermove = m => { box.style.left = Math.max(0, Math.min(innerWidth - 80, m.clientX - dx)) + 'px'; box.style.top = Math.max(0, Math.min(innerHeight - 40, m.clientY - dy)) + 'px'; };
      head.onpointerup = () => { head.onpointermove = null; };
    };
    box.onkeydown = e => e.stopPropagation();
    box.append(head, ...kids);
    document.body.append(box);
    return box;
  };

  // 参照: 画像を表示し、タップした位置の色を取る
  const reference = () => {
    const view = el('canvas', { className: 'ux-ref' });
    const file = el('input', { type: 'file', accept: 'image/*' });
    file.onchange = async () => {
      if (!file.files[0]) return;
      try {
        const img = await createImageBitmap(file.files[0]);
        const k = Math.min(1, 1200 / Math.max(img.width, img.height));
        view.width = img.width * k; view.height = img.height * k;
        view.getContext('2d').drawImage(img, 0, 0, view.width, view.height);
      } catch { toast('画像を読み込めませんでした', 'bad'); }
    };
    view.onclick = e => {
      const r = view.getBoundingClientRect();
      const p = view.getContext('2d').getImageData((e.clientX - r.left) * view.width / r.width, (e.clientY - r.top) * view.height / r.height, 1, 1).data;
      if (!p[3]) return;
      const hex = document.getElementById('hexInput');
      hex.value = '#' + [p[0], p[1], p[2]].map(v => v.toString(16).padStart(2, '0')).join('');
      hex.dispatchEvent(new Event('input', { bubbles: true }));
      hex.dispatchEvent(new Event('change', { bubbles: true }));
    };
    win('参照（タップで色を取る）', [file, view]);
  };

  // テキスト: 新しいレイヤーに中央配置。位置は移動ツールで調整
  const text = () => {
    const area = el('textarea', { rows: 3, placeholder: '文字を入力' });
    const size = el('input', { type: 'number', value: 64, min: 8, max: 600 });
    const box = win('テキスト', [area, el('label', {}, ['大きさ ', size]), btn('レイヤーに追加', () => {
      if (!area.value.trim()) return;
      addLayer();
      const L = activeLayer(), c = L.ctx, px = Math.max(8, Math.min(600, +size.value || 64));
      c.save();
      c.font = `${px}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = document.getElementById('hexInput').value;
      const lines = area.value.split('\n');
      lines.forEach((line, i) => c.fillText(line, doc.w / 2, doc.h / 2 + (i - (lines.length - 1) / 2) * px * 1.3));
      c.restore();
      markDirty(); updateThumb(L); requestRender(); box.remove();
    })]);
  };

  // 色調加工: 選んだレイヤー全体に適用 (元に戻せる)
  const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;
  const gray = (r, g, b) => .299 * r + .587 * g + .114 * b;
  const FILTERS = {
    '明るく': d => [d[0] + 20, d[1] + 20, d[2] + 20],
    '暗く': d => [d[0] - 20, d[1] - 20, d[2] - 20],
    'コントラスト強め': d => d.map(v => (v - 128) * 1.2 + 128),
    '鮮やかに': d => { const y = gray(...d); return d.map(v => y + (v - y) * 1.25); },
    'モノクロ': d => { const y = gray(...d); return [y, y, y]; },
    '色の反転': d => d.map(v => 255 - v),
    '線画抽出（白を透明に）': null
  };
  const apply = name => {
    const L = activeLayer();
    if (!L || !L.visible) { toast('表示中のレイヤーを選んでください', 'bad'); return; }
    const before = L.ctx.getImageData(0, 0, doc.w, doc.h);
    const after = new ImageData(new Uint8ClampedArray(before.data), doc.w, doc.h), p = after.data, f = FILTERS[name];
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue;
      if (f) { const c = f([p[i], p[i + 1], p[i + 2]]); p[i] = clamp(c[0]); p[i + 1] = clamp(c[1]); p[i + 2] = clamp(c[2]); }
      else { p[i + 3] = p[i + 3] * (255 - gray(p[i], p[i + 1], p[i + 2])) / 255; p[i] = p[i + 1] = p[i + 2] = 0; }
    }
    L.ctx.putImageData(after, 0, 0);
    pushHistory({ t: 'px', layerId: L.id, before, x: 0, y: 0 });
    markDirty(); updateThumb(L); requestRender();
  };
  const filters = () => win('色調加工（レイヤー全体）', Object.keys(FILTERS).map(n => btn(n, () => apply(n))));

  bar.append(btn('参照', reference, '参照ウィンドウ'), btn('文字', text, 'テキストを追加'), btn('加工', filters, '色調加工'));
})();
