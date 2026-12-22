(function (w, d) {
  // Bing Webmaster Guidelines（クローキング禁止）対応: クローラーだけを
  // 免除せず、全員に同じ本文を配信する。非対応・旧環境ではリダイレクト
  // せず、全員共通の案内バナーを表示する（bot UA判定は廃止）。
  var ua = (w.navigator && w.navigator.userAgent) ? w.navigator.userAgent : "";
  var path = (w.location && w.location.pathname) ? w.location.pathname : "/";
  var isAbout = path === "/" || path === "/index.html" || path === "/about" || path === "/products/chat" || /\/about\/?$/.test(path) || /\/products\/chat\/?$/.test(path);
  var isLegacyPage = path === "/legacy" || /\/legacy\/?$/.test(path);
  if (isAbout || isLegacyPage) return;

  var nt = ua.match(/Windows NT ([0-9.]+)/i);
  var ie = ua.match(/MSIE ([0-9.]+)/i);
  var trident = ua.match(/Trident\/.*rv:([0-9.]+)/i);
  var ieVersion = trident ? parseFloat(trident[1]) : (ie ? parseFloat(ie[1]) : 0);
  var oldWindows = false;
  var version = nt ? parseFloat(nt[1]) : 0;
  if (nt) oldWindows = version < 6.1;

  var hasXHR = false;
  var hasWebSocket = false;
  var hasPromise = false;
  try { hasXHR = !!w.XMLHttpRequest; } catch (e1) {}
  try { hasWebSocket = !!w.WebSocket; } catch (e2) {}
  try { hasPromise = !!w.Promise; } catch (e3) {}

  var legacyIE = ieVersion >= 8 && ieVersion <= 11;
  var unsupported = oldWindows || (ieVersion > 0 && ieVersion <= 7) || !hasXHR;
  var legacy = !unsupported && (legacyIE || !hasWebSocket || !hasPromise);
  if (!unsupported && !legacy) return;

  function showDeviceScreen() {
    // 9.1.9.133: 非対応デバイスは全画面表示（Matsu承認デザイン）。本文は全員に同じHTMLを配信し、
    // クローラー免除はしない（クローキング回避）。旧環境向けレガシー案内は従来バナーのまま。
    if (!d.body || d.getElementById("foamiaDeviceScreen")) return;
    var st = d.createElement("style");
    st.textContent = ".fm-dev{position:fixed;inset:0;z-index:2147483646;background:#fff;color:#111;overflow:hidden;font-family:Arial,'Noto Sans JP',sans-serif}"
      + ".fm-dev-main{position:relative;height:100%;text-align:center;padding:54px 48px 0;box-sizing:border-box}"
      + ".fm-dev-logo{width:150px;height:150px}"
      + ".fm-dev h1{font-size:42px;line-height:1.4;font-weight:bold;max-width:900px;margin:18px auto 0}"
      + ".fm-dev p{font-size:20px;line-height:1.75;max-width:800px;margin:28px auto 0}"
      + ".fm-dev-arc{position:absolute;left:50%;margin-left:-1200px;bottom:-430px;width:2400px;height:700px;background:#14968c;color:#fff;text-align:center;padding-top:128px;box-sizing:border-box;border-radius:50%}"
      + ".fm-dev-arc a{color:#fff;font-size:20px;margin:0 28px}"
      + ".fm-dev-copy{margin-top:34px;font-size:20px}"
      + "@media (max-width:640px){.fm-dev-main{padding:64px 28px 0}.fm-dev-logo{width:110px;height:110px}.fm-dev h1{font-size:28px}.fm-dev p{font-size:16px}.fm-dev-arc{width:150vw;margin-left:-75vw;height:62vh;bottom:-34vh;padding-top:64px}.fm-dev-arc a{display:block;margin:0 0 30px;font-size:17px}.fm-dev-copy{font-size:16px}}";
    d.head.appendChild(st);
    var root = d.createElement("div");
    root.id = "foamiaDeviceScreen";
    root.className = "fm-dev";
    root.setAttribute("role", "alert");
    var main = d.createElement("div"); main.className = "fm-dev-main";
    var logo = d.createElement("img"); logo.className = "fm-dev-logo"; logo.src = "/foamia-logo-512.png"; logo.alt = "Foamia";
    var h = d.createElement("h1"); h.textContent = "お使いのデバイスからはFoamiaサービスを利用できません";
    var p = d.createElement("p"); p.textContent = "このデバイスは Foamia を安定的に実行できません。そのため、利用できません。";
    var arc = d.createElement("div"); arc.className = "fm-dev-arc";
    var terms = d.createElement("a"); terms.href = "/terms"; terms.textContent = "利用規約";
    var privacy = d.createElement("a"); privacy.href = "/privacy"; privacy.textContent = "プライバシーポリシー";
    var copy = d.createElement("div"); copy.className = "fm-dev-copy"; copy.textContent = "©Foamia Chat";
    arc.appendChild(terms); arc.appendChild(privacy); arc.appendChild(copy);
    main.appendChild(logo); main.appendChild(h); main.appendChild(p); main.appendChild(arc);
    root.appendChild(main);
    d.body.appendChild(root);
  }
  function showBanner() {
    if (unsupported) { showDeviceScreen(); return; }
    if (!d.body || d.getElementById("foamiaSupportGateBanner")) return;
    var bar = d.createElement("div");
    bar.id = "foamiaSupportGateBanner";
    bar.setAttribute("role", "alert");
    bar.style.cssText = "position:relative;z-index:2147483646;margin:0;padding:12px 20px;background:#fff0e8;border-bottom:1px solid #e8a27f;color:#71351d;font:700 14px/1.55 Arial,'Noto Sans JP',sans-serif;text-align:center";
    // 外部入力は含まない固定文言だが、innerHTML を使わず DOM 構築に統一する
    // （将来の改修でユーザー入力が混入しても XSS にならないため）。
    var link = d.createElement("a");
    if (unsupported) {
      bar.appendChild(d.createTextNode("お使いのブラウザ・OSではチャットを利用できません。対応環境は Windows 10 以降、iOS 26 以降、Android 14 以降、ChromeOS です。 "));
      link.href = "/products/chat#support";
      link.textContent = "対応環境を見る";
      bar.appendChild(link);
    } else {
      bar.appendChild(d.createTextNode("お使いのブラウザでは一部の機能が使えない場合があります。旧環境向けの "));
      link.href = "/legacy";
      link.textContent = "レガシー版";
      bar.appendChild(link);
      bar.appendChild(d.createTextNode(" もご利用いただけます。"));
    }
    d.body.insertBefore(bar, d.body.firstChild);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", showBanner);
  else showBanner();
}(window, document));
