/* モーション v1: 操作への応答と「何が変わったか」だけを静かに動かす（ホバー演出や弾む動きは使わない）。
   送信した吹き出しの移動・会話の押し上げ・ルーム切替・モーダル・添付メニュー・数字の切替・画像の表示。
   reduced-motion では何もしない。 */
(function () {
  'use strict';
  if (window.__fmMotion || !Element.prototype.animate) return;
  window.__fmMotion = 1;
  var EASE = 'cubic-bezier(.22,1,.36,1)', D = 380;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  function off() { return mq.matches || document.hidden || document.documentElement.getAttribute('data-motion') === 'reduced'; }
  /* 個別の translate / scale を使い、既存の transform を上書きしない */
  function go(el, from, ms, delay) {
    if (el && !off()) el.animate([Object.assign({ offset: 0 }, from)], { duration: ms || D, easing: EASE, delay: delay || 0, fill: 'backwards' });
  }
  function $(id) { return document.getElementById(id); }

  function css() {
    var on = ':root:not([data-motion="reduced"]) ';
    var el = document.createElement('style');
    el.textContent = '@media (prefers-reduced-motion:no-preference){' +
      on + '.overlay{transition:opacity .22s ease,display .22s allow-discrete}' +
      on + '.overlay.fm-out{opacity:0;pointer-events:none}' +
      '@starting-style{' + on + '.overlay{opacity:0}}' +
      on + '.overlay .modal{animation:fmSheetIn .38s ' + EASE + ' both}' +
      on + '.reaction-chip{animation:fmChipIn .3s ' + EASE + ' both}' +
      on + 'button:active:not(:disabled){scale:.96;transition:scale .09s}}' +
      '@keyframes fmSheetIn{from{opacity:0;transform:translateY(18px) scale(.975)}}' +
      '@keyframes fmChipIn{from{opacity:0;transform:translateY(4px) scale(.92)}}';
    document.head.appendChild(el);
  }

  function watch(el, cb, opt) { if (el) new MutationObserver(cb).observe(el, opt); }

  function init() {
    css();
    var list = $('messages'), inner = $('messagesInner'), input = $('messageInput');
    var sent = null, atBottom = true, roomAt = 0;

    if (list) list.addEventListener('scroll', function () { atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 90; }, { passive: true });

    document.addEventListener('submit', function (e) {
      if (!e.target || e.target.id !== 'composerForm' || !input || !input.value.trim()) return;
      sent = { at: Date.now(), r: input.getBoundingClientRect() };
      var icon = document.querySelector('#sendButton svg');
      if (icon && !off()) icon.animate([
        { translate: '0 0', opacity: 1 }, { translate: '8px -8px', opacity: 0, offset: 0.45 },
        { translate: '-7px 7px', opacity: 0, offset: 0.46 }, { translate: '0 0', opacity: 1 }
      ], { duration: 440, easing: EASE });
    }, true);

    watch(inner, function (records) {
      var added = [], removed = false;
      records.forEach(function (r) {
        r.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains('message')) added.push(n); });
        r.removedNodes.forEach(function (n) { if (n.classList && n.classList.contains('message')) removed = true; });
      });
      if (!added.length || off()) return;

      /* ルーム切替直後の一括表示: 下の数件だけを順に */
      if (added.length >= 3) {
        if (Date.now() - roomAt < 4000) {
          roomAt = 0;
          var tail = inner.querySelectorAll('.message'), from = Math.max(0, tail.length - 10);
          for (var i = from; i < tail.length; i++) go(tail[i], { opacity: 0, translate: '0 14px' }, 420, (i - from) * 28);
        }
        return;
      }

      var node = added[added.length - 1];
      if (!node.classList.contains('fm-msg-enter') || removed) return;
      var all = inner.getElementsByClassName('message');
      if (node !== all[all.length - 1]) return;
      /* 前の会話が跳ねずに滑り上がる */
      var h = 0;
      if (atBottom && list && list.scrollHeight > list.clientHeight + node.offsetHeight) {
        h = node.offsetHeight;
        go(inner, { translate: '0 ' + h + 'px' });
      }
      /* 入力欄の文字がそのまま吹き出しになる */
      if (sent && node.classList.contains('mine') && Date.now() - sent.at < 1500) {
        var b = node.querySelector('.bubble-wrap') || node.querySelector('.bubble');
        if (b) {
          var r = b.getBoundingClientRect();
          go(b, { opacity: 0.35, translate: (sent.r.left - r.left) + 'px ' + (sent.r.top - r.top - h) + 'px' });
        }
        sent = null;
      }
    }, { childList: true, subtree: true });

    if (inner) inner.addEventListener('load', function (e) {
      var img = e.target;
      if (img.tagName === 'IMG' && !img.closest('.msg-avatar')) go(img, { opacity: 0, filter: 'blur(10px)' }, 460);
    }, true);

    var title = $('roomTitleText'), lastTitle = title ? title.textContent : '';
    if (lastTitle) roomAt = Date.now();
    watch(title, function () {
      if (title.textContent === lastTitle) return;
      lastTitle = title.textContent;
      roomAt = Date.now();
      atBottom = true;
      go(title, { opacity: 0, translate: '0 8px' }, 320);
    }, { childList: true, characterData: true, subtree: true });

    ['unreadScrollBadge', 'onlineBadgeDesktop', 'onlineBadgeMobile', 'roomOnlineBadge'].forEach(function (id) {
      var el = $(id), prev = el ? el.textContent : '';
      watch(el, function () {
        if (el.textContent === prev) return;
        prev = el.textContent;
        go(el, { opacity: 0, translate: '0 45%' }, 260);
      }, { childList: true, characterData: true, subtree: true });
    });

    /* 隠れていた要素が現れた瞬間だけ動かす */
    function onShow(el, run) {
      if (!el) return;
      function shown() { var s = getComputedStyle(el); return !el.hidden && s.display !== 'none' && s.visibility !== 'hidden'; }
      var was = shown();
      watch(el, function () { var now = shown(); if (now && !was) run(el); was = now; }, { attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    }
    onShow($('scrollBottomBtn'), function (el) { go(el, { opacity: 0, translate: '0 12px', scale: '.9' }, 300); });
    onShow($('pinJumpBtn'), function (el) { go(el, { opacity: 0, translate: '0 -8px' }, 300); });
    onShow($('pendingPreview'), function (el) { go(el, { opacity: 0, translate: '0 10px' }, 300); });
    onShow($('typingBar'), function (el) { go(el, { opacity: 0, translate: '0 6px' }, 260); });
    onShow($('attachPopup'), function (el) {
      go(el, { opacity: 0, translate: '0 10px', scale: '.97' }, 260);
      Array.prototype.forEach.call(el.children, function (c, i) { go(c, { opacity: 0, translate: '0 7px' }, 280, 30 + i * 26); });
    });

    /* モーダルを閉じるときも短くフェード */
    document.querySelectorAll('.overlay').forEach(function (o) {
      var open = o.classList.contains('open');
      watch(o, function () {
        var now = o.classList.contains('open');
        if (now !== open) o.classList.toggle('fm-out', !now);
        open = now;
      }, { attributes: true, attributeFilter: ['class'] });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
