/* Foamia Chat 9.1.9.138 — 制限・メンテナンス画面（5種共通デザイン）
 * 1 maintenance: 夜間メンテナンス（1:00〜4:00）
 * 2 renewal: リニューアル中（管理者トグル）
 * 3 restriction: 利用制限（理由・目安時間つき）
 * 4 evasion: 制限回避検出（無期限・異議申し立て）
 * 5 device: デバイス利用不可
 * デザインは Matsu 承認モック（スマホ版原画＋PC版調整）準拠。
 * window.__fmStatusScreen.show(kind, opts) / .build(kind, opts)
 * opts: {reason, durationText, appealUrl, title, body, buttonText, buttonHref, id}
 */
(function (w, d) {
  "use strict";
  var CSS = [
    ".fm-status-screen{position:fixed;inset:0;z-index:100003;background:#fff;color:#111;overflow:hidden;font-family:system-ui,-apple-system,'Segoe UI','Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif}",
    ".fm-status-screen[hidden]{display:none!important}",
    ".fm-status-main{position:relative;height:100%;height:100dvh;display:flex;flex-direction:column;align-items:center;text-align:center;padding:54px 48px 0;box-sizing:border-box}",
    ".fm-status-logo{width:168px;height:168px;object-fit:contain;margin-bottom:22px}",
    ".fm-status-title{font-size:45px;line-height:1.38;font-weight:800;letter-spacing:.01em;max-width:980px;margin:0;text-wrap:balance}",
    ".fm-status-body{margin:30px 0 0;font-size:21.5px;line-height:1.75;max-width:860px;text-wrap:pretty}",
    ".fm-status-body strong{font-weight:800}",
    ".fm-status-reason{margin:34px 0 0;font-size:21.5px}",
    ".fm-status-btn{margin-top:42px;width:540px;max-width:100%;height:70px;border:0;border-radius:20px;background:#14968c;color:#fff;font:inherit;font-size:23px;cursor:pointer;box-shadow:0 10px 28px rgba(20,150,140,.18);display:inline-flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box}",
    ".fm-status-btn:hover{background:#128a81}",
    ".fm-status-arc{position:absolute;left:50%;bottom:-430px;transform:translateX(-50%);width:2400px;height:700px;border-radius:50%;background:#14968c;color:#fff;display:flex;flex-direction:column;align-items:center;padding-top:128px;box-sizing:border-box}",
    ".fm-status-links{display:flex;gap:56px;font-size:20px}",
    ".fm-status-links a{color:#fff;text-underline-offset:5px}",
    ".fm-status-copy{margin:34px 0 0;font-size:20px}",
    "@media (max-height:900px){.fm-status-main{padding-top:34px}.fm-status-logo{width:132px;height:132px;margin-bottom:14px}.fm-status-title{font-size:38px}.fm-status-body{margin-top:20px;font-size:19px}.fm-status-btn{margin-top:28px;height:62px}.fm-status-arc{bottom:-470px;padding-top:112px}}",
    /* スマホ: 原画どおり弧を大きく、リンクは縦並び */
    "@media (max-width:640px){.fm-status-main{padding:64px 28px 0}.fm-status-logo{width:120px;height:120px;margin-bottom:34px}.fm-status-title{font-size:29px;line-height:1.45}.fm-status-body{margin-top:34px;font-size:16.5px;line-height:1.8}.fm-status-reason{margin-top:30px;font-size:16.5px}.fm-status-btn{margin-top:44px;height:64px;border-radius:18px;font-size:19px}.fm-status-arc{width:150vw;height:62vh;bottom:-34vh;padding-top:64px}.fm-status-links{flex-direction:column;gap:30px;font-size:17px;align-items:center}.fm-status-copy{margin-top:42px;font-size:16px}}",
    "@media (max-width:640px) and (max-height:740px){.fm-status-main{padding-top:36px}.fm-status-logo{width:92px;height:92px;margin-bottom:20px}.fm-status-title{font-size:25px}.fm-status-body{margin-top:22px;font-size:15px}.fm-status-btn{margin-top:28px;height:56px}.fm-status-arc{padding-top:44px}.fm-status-links{gap:20px}.fm-status-copy{margin-top:28px}}"
  ].join("\n");

  function ensureStyle() {
    if (d.getElementById("fm-status-style")) return;
    var st = d.createElement("style");
    st.id = "fm-status-style";
    st.textContent = CSS;
    (d.head || d.documentElement).appendChild(st);
  }

  // body は固定文言＋<strong>のみ。差し込み値（理由・時間）は textContent で入れる。
  var SCREENS = {
    maintenance: {
      title: "Foamia Chatのチャット機能は現在メンテナンス中です",
      body: "ご迷惑をおかけしますが、ご了承ください。Foamia Chatでは、午前1時から4時ごろの間に夜間メンテナンスを行います。",
      buttonText: "Foamia トップへ", buttonHref: "/"
    },
    renewal: {
      title: "Foamia Chatのチャット機能は現在リニューアル中です",
      body: "ご迷惑をおかけしますが、ご了承ください。通常、数分から数時間で終了します。",
      buttonText: "Foamia トップへ", buttonHref: "/"
    },
    restriction: {
      title: "チャットの利用制限が有効になりました",
      bodyParts: ["チャット規約の違反が確認されました。あなたの利用制限の目安は ", { strong: "duration" }, " です。制限を不正に回避した場合、", { strong: "更なる制限が実行" }, "される場合があります。回避行為は禁止されています。"],
      durationText: "5分間"
    },
    evasion: {
      title: "チャット制限回避行為が検出されました",
      bodyParts: ["既存の制限を回避する行動が検出されました。利用制限は延長され、制限は ", { strong: "無期限" }, " になりました。Foamiaサービス以外にも、一部サービスも制限される場合があります。"],
      buttonText: "異議申し立て", buttonHref: "/forms/defect"
    },
    device: {
      title: "お使いのデバイスからはFoamiaサービスを利用できません",
      body: "このデバイスは Foamia を安定的に実行できません。そのため、利用できません。"
    }
  };

  // href は同一オリジンの絶対パスか https のみ。//evil.example のような
  // プロトコル相対URL・バックスラッシュ・空白/制御文字混じりは "/" へ落とす。
  function safeHref(href) {
    var h = String(href == null ? "" : href).trim();
    if (!h || /[\s\u0000-\u001f\u007f\\]/.test(h)) return "/";
    if (/^https:\/\//i.test(h)) return h;
    if (h.charAt(0) === "/" && h.charAt(1) !== "/") return h;
    return "/";
  }

  function build(kind, opts) {
    opts = opts || {};
    var def = SCREENS[kind] || SCREENS.maintenance;
    ensureStyle();
    var root = d.createElement("div");
    root.className = "fm-status-screen";
    root.setAttribute("role", "alert");
    root.setAttribute("data-fm-status", kind);
    if (opts.id) root.id = opts.id;
    var main = d.createElement("main");
    main.className = "fm-status-main";
    var logo = d.createElement("img");
    logo.className = "fm-status-logo";
    logo.src = "/foamia-logo-512.png";
    logo.alt = "Foamia";
    var h = d.createElement("h1");
    h.className = "fm-status-title";
    h.textContent = opts.title || def.title;
    var p = d.createElement("p");
    p.className = "fm-status-body";
    if (opts.body) {
      p.textContent = opts.body;
    } else if (def.bodyParts) {
      def.bodyParts.forEach(function (part) {
        if (typeof part === "string") { p.appendChild(d.createTextNode(part)); return; }
        var strong = d.createElement("strong");
        // duration 0 / durationMin 0 / indefinite は無期限。既定の「5分間」に落とさない。
        var indefinite = opts.indefinite === true || opts.duration === 0 || opts.durationMin === 0;
        strong.textContent = part.strong === "duration"
          ? (indefinite ? "無期限" : (opts.durationText || def.durationText || "5分間"))
          : part.strong;
        p.appendChild(strong);
      });
    } else {
      p.textContent = def.body || "";
    }
    main.appendChild(logo);
    main.appendChild(h);
    main.appendChild(p);
    if (opts.reason) {
      var reason = d.createElement("p");
      reason.className = "fm-status-reason";
      reason.textContent = "制限理由：" + String(opts.reason).slice(0, 120);
      main.appendChild(reason);
    }
    var buttonText = opts.buttonText || def.buttonText;
    if (buttonText) {
      var btn = d.createElement("a");
      btn.className = "fm-status-btn";
      btn.textContent = buttonText;
      var href = opts.appealUrl && kind === "evasion" ? opts.appealUrl : (opts.buttonHref || def.buttonHref || "/");
      btn.href = safeHref(href);
      if (/^https:\/\//i.test(btn.href)) { btn.target = "_blank"; btn.rel = "noopener noreferrer"; }
      main.appendChild(btn);
    }
    var footer = d.createElement("footer");
    footer.className = "fm-status-arc";
    var nav = d.createElement("nav");
    nav.className = "fm-status-links";
    nav.setAttribute("aria-label", "規約");
    [["利用規約", "/terms"], ["プライバシーポリシー", "/privacy"]].forEach(function (pair) {
      var a = d.createElement("a");
      a.href = pair[1];
      a.textContent = pair[0];
      nav.appendChild(a);
    });
    var copy = d.createElement("p");
    copy.className = "fm-status-copy";
    copy.textContent = "©Foamia Chat";
    footer.appendChild(nav);
    footer.appendChild(copy);
    main.appendChild(footer);
    root.appendChild(main);
    return root;
  }

  function show(kind, opts) {
    opts = opts || {};
    var old = d.querySelector(".fm-status-screen[data-fm-status]");
    if (old) old.remove();
    var el = build(kind, opts);
    try { d.querySelectorAll("dialog[open]").forEach(function (dlg) { try { dlg.close(); } catch (_) {} }); } catch (_) {}
    d.body.appendChild(el);
    return el;
  }

  w.__fmStatusScreen = { build: build, show: show, screens: SCREENS, safeHref: safeHref };
})(window, document);
