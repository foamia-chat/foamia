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

  function showBanner() {
    if (!d.body || d.getElementById("foamiaSupportGateBanner")) return;
    var bar = d.createElement("div");
    bar.id = "foamiaSupportGateBanner";
    bar.setAttribute("role", "alert");
    bar.style.cssText = "position:relative;z-index:2147483646;margin:0;padding:12px 20px;background:#fff0e8;border-bottom:1px solid #e8a27f;color:#71351d;font:700 14px/1.55 Arial,'Noto Sans JP',sans-serif;text-align:center";
    if (unsupported) {
      bar.innerHTML = "お使いのブラウザ・OSではチャットを利用できません。対応環境は Windows 10 以降、iOS 26 以降、Android 14 以降、ChromeOS です。 <a href=\"/products/chat#support\">対応環境を見る</a>";
    } else {
      bar.innerHTML = "お使いのブラウザでは一部の機能が使えない場合があります。旧環境向けの <a href=\"/legacy\">レガシー版</a> もご利用いただけます。";
    }
    d.body.insertBefore(bar, d.body.firstChild);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", showBanner);
  else showBanner();
}(window, document));
