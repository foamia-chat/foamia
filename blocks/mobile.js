/* Foamia Blocks スマホ対応 v2 (2026-12-11)
 * - 下タブ (ブロック / ステージ / スプライト / パレット開閉 / 実行 / 停止)
 * - ステージの収まり (ヘッダーは等倍のまま、ステージだけ拡大縮小して中央に)
 * - ワークスペースのピンチズーム (2本指、Blockly の wheel ズーム経由)
 * - 初回に使い方のヒントを表示
 * デスクトップでは CSS が何も表示しないため動作に影響しない。
 * 再適用しても二重化しないよう冪等にしてある。
 */
(() => {
  'use strict';
  if (window.__foamiaMobile) return;
  window.__foamiaMobile = true;

  const q = s => document.querySelector(s);
  const cls = part => `[class*="${part}"]`;
  const resize = () => dispatchEvent(new Event('resize'));
  const isStageView = () => document.body.dataset.fm === 'stage';

  /* ── 1) 下タブ ─────────────────────────────── */
  const nav = document.createElement('div');
  nav.id = 'fm-tabs';

  const view = name => {
    document.body.dataset.fm = name;
    [...nav.children].forEach(b => {
      if (b.dataset.view) b.setAttribute('aria-pressed', String(b.dataset.view === name));
    });
    resize();
    requestAnimationFrame(fitStage);
    setTimeout(fitStage, 120);
  };

  const add = (name, d, onclick, id) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${name}</span>`;
    b.onclick = onclick;
    if (id) b.dataset.view = id;
    nav.append(b);
    return b;
  };

  add('ブロック', 'M4 5h5l2 2 2-2h7v12h-7l-2 2-2-2H4Z', () => view('code'), 'code');
  add('ステージ', 'M3 5h18v14H3Zm7 4 5 3-5 3Z', () => view('stage'), 'stage');
  add('スプライト', 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c1-8 15-8 16 0', () => view('sprites'), 'sprites');
  const paletteBtn = add('パレット', 'M4 4h6v16H4Zm10 4h6m-6 4h6m-6 4h6', () => {
    view('code');
    const hidden = document.body.classList.toggle('fm-nopalette');
    paletteBtn.setAttribute('aria-pressed', String(!hidden));
  });
  add('実行', 'M6 21V4m0 1h12l-3 4 3 4H6', () => {
    view('stage');
    q(cls('green-flag_green-flag'))?.click();
  });
  add('停止', 'M6 6h12v12H6Z', () => {
    q(cls('stop-all_stop-all'))?.click();
  });

  document.body.append(nav);
  document.body.dataset.fm = 'code';
  nav.children[0].setAttribute('aria-pressed', 'true');
  paletteBtn.setAttribute('aria-pressed', 'true');

  /* カテゴリを選んだらパレットを開き直す (開閉ボタンの状態も合わせる) */
  addEventListener('pointerdown', e => {
    if (e.target?.closest?.('.scratchCategoryMenu') && document.body.classList.contains('fm-nopalette')) {
      document.body.classList.remove('fm-nopalette');
      paletteBtn.setAttribute('aria-pressed', 'true');
    }
  }, true);

  /* ── 2) ステージの収まり ────────────────────── */
  /* ヘッダー (旗・拡大縮小ボタン) は等倍のまま、ステージ本体だけ
   * コンテナに収まる倍率へ。中央寄せは wrapper の flex と translateY で行う。 */
  let stageRO = null;
  const fitStage = () => {
    if (!isStageView()) return;
    const wrap = q(cls('stage-wrapper_stage-wrapper'));
    const stage = q(cls('stage_stage'));
    if (!wrap || !stage || !wrap.offsetWidth || !stage.offsetWidth) return;
    const header = wrap.firstElementChild;
    const headH = header && String(header.className).includes('stage-header') ? header.offsetHeight : 0;
    const availW = wrap.clientWidth;
    const availH = Math.max(80, wrap.clientHeight - headH);
    const W = stage.offsetWidth;
    const H = stage.offsetHeight;
    const k = Math.min(availW / W, availH / H, 1);
    if (!isFinite(k) || k <= 0) return;
    const dy = Math.max(0, (availH - H * k) / 2);
    stage.style.transformOrigin = 'top center';
    stage.style.transform = `translateY(${dy}px) scale(${k})`;
  };
  const refit = () => requestAnimationFrame(fitStage);
  const watchStage = () => {
    const wrap = q(cls('stage-wrapper_stage-wrapper'));
    const stage = q(cls('stage_stage'));
    if (!wrap || stageRO) return;
    stageRO = new ResizeObserver(refit);
    stageRO.observe(wrap);
    if (stage) stageRO.observe(stage);
  };
  addEventListener('resize', refit);
  addEventListener('orientationchange', () => setTimeout(refit, 300));
  if (window.visualViewport) visualViewport.addEventListener('resize', refit);
  const watchTimer = setInterval(() => {
    watchStage();
    if (stageRO && q(cls('stage_stage'))) clearInterval(watchTimer);
  }, 500);
  setTimeout(() => clearInterval(watchTimer), 30000);

  /* ── 3) ワークスペースのピンチズーム ───────────── */
  /* Blockly (sb チャンク) は wheel イベントでズームする
   * (onMouseWheel_: ctrlKey なら deltaY/50 倍で clientX/Y を中心に zoom)。
   * 2本指のタッチを距離の変化に変換して合成 wheel を飛ばす。
   * ブロックやフライアウト上では始動しないので、通常のブロック操作は壊さない。
   * touchend は Blockly 側の後片付け (touchIdentifier_ のクリア) に必要なため
   * ブロックしない。 */
  let pinching = false;
  let lastDist = 0;

  const pinchableTarget = t => {
    if (!t || !t.target || !t.target.closest) return false;
    if (t.target.closest('[data-id],.blocklyFlyout,.blocklyToolboxDiv,.blocklyWidgetDiv,.blocklyDropDownDiv')) return false;
    return !!t.target.closest('.injectionDiv');
  };

  /* Blockly の zoom(amount) は「scaleSpeed^amount 倍」する (onMouseWheel_ は
   * amount = -deltaY/50)。指の比率 r をそのまま倍率にするには
   * amount = log_{scaleSpeed}(r) を飛ばす (scaleSpeed は既定 1.2)。 */
  const ZOOM_SPEED = 1.2;
  const zoomAt = (cx, cy, ratio) => {
    try {
      /* Blockly は svgGroup_ (blocklyMainBackground の祖先) に wheel をバインドしている。
       * 背景要素から bubbles で飛ばせば本物の wheel と同じ経路で届く。 */
      const bg = q('.injectionDiv .blocklyMainBackground') || q('.injectionDiv > svg');
      if (!bg) return;
      const amount = Math.log(Math.max(0.2, Math.min(5, ratio))) / Math.log(ZOOM_SPEED);
      bg.dispatchEvent(new WheelEvent('wheel', {
        bubbles: true,
        cancelable: true,
        clientX: cx,
        clientY: cy,
        ctrlKey: true,
        deltaY: -50 * amount,
        deltaMode: 0
      }));
    } catch (e) { /* WheelEvent 非対応などは無視 */ }
  };

  const dist2 = ts => {
    const dx = ts[0].clientX - ts[1].clientX;
    const dy = ts[0].clientY - ts[1].clientY;
    return Math.max(1, Math.hypot(dx, dy));
  };

  /* ワークスペース (.injectionDiv) は GUI の描画後に出現するので、
   * 見つかった時点でリスナーを取り付ける */
  let pinchAttached = false;
  const attachPinch = () => {
    const inj = q('.injectionDiv');
    if (!inj || pinchAttached) return;
    pinchAttached = true;
    /* touchstart は検出のみ。preventDefault でブラウザーのページズームを防ぐ
     * (2本目のタッチは Blockly 側で識別子違いとして無視される)。 */
    inj.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        const ts = [...e.touches];
        if (ts.every(pinchableTarget)) {
          pinching = true;
          lastDist = dist2(ts);
        }
      }
      if (pinching) e.preventDefault();
    }, { capture: true, passive: false });

    /* pinching 中の move は握り潰す (Blockly の1本指スクロールと競合しないように) */
    inj.addEventListener('touchmove', e => {
      if (!pinching) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.touches.length === 2) {
        const d = dist2([...e.touches]);
        const ratio = d / lastDist;
        lastDist = d;
        if (Math.abs(ratio - 1) > 0.01) {
          const ts = e.touches;
          zoomAt(
            (ts[0].clientX + ts[1].clientX) / 2,
            (ts[0].clientY + ts[1].clientY) / 2,
            ratio
          );
        }
      }
    }, { capture: true, passive: false });

    /* touchend/touchcancel は通す (Blockly の後片付け)。状態だけ戻す。 */
    const endPinch = e => {
      if (pinching && e.touches.length < 2) pinching = false;
    };
    inj.addEventListener('touchend', endPinch, { capture: true });
    inj.addEventListener('touchcancel', endPinch, { capture: true });
  };
  const pinchTimer = setInterval(() => {
    attachPinch();
    if (pinchAttached) clearInterval(pinchTimer);
  }, 300);
  setTimeout(() => clearInterval(pinchTimer), 60000);

  /* ── 4) 初回ヒント ───────────────────────────── */
  const TIPS_KEY = 'fm-mobile-tips-v2';
  const coarse = matchMedia('(pointer:coarse)').matches;
  let stored = null;
  try { stored = localStorage.getItem(TIPS_KEY); } catch (e) {}
  if (coarse && !stored) {
    const tip = document.createElement('div');
    tip.id = 'fm-tips';
    tip.innerHTML = `
      <div class="fm-tips-card" role="dialog" aria-label="スマホでの使い方">
        <h2>スマホでの使い方</h2>
        <ul>
          <li>下のタブで<b>ブロック / ステージ / スプライト</b>を切り替えます</li>
          <li>「パレット」でブロックの一覧を開閉します</li>
          <li><b>1本指のドラッグ</b>: ブロックを動かす・画面をスクロール</li>
          <li><b>2本指のピンチ</b>: ワークスペースの拡大・縮小</li>
          <li><b>長押し</b>: ブロックなどのメニューを開く</li>
          <li>ワークスペース右下の <b>＋／－／⟲</b> でも拡大縮小できます</li>
          <li>画面を<b>横向き</b>にすると作業エリアが広く使えます</li>
        </ul>
        <button type="button">はじめる</button>
      </div>`;
    tip.querySelector('button').onclick = () => {
      tip.remove();
      try { localStorage.setItem(TIPS_KEY, '1'); } catch (e) {}
    };
    document.body.append(tip);
  }
})();
