(function (w, d) {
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

  if (nt) {
    oldWindows = version < 6.1;
  }

  var hasXHR = false;
  var hasWebSocket = false;
  var hasPromise = false;
  try { hasXHR = !!w.XMLHttpRequest; } catch (e1) {}
  try { hasWebSocket = !!w.WebSocket; } catch (e2) {}
  try { hasPromise = !!w.Promise; } catch (e3) {}

  var legacyIE = ieVersion >= 8 && ieVersion <= 11;
  var unsupported = oldWindows || (ieVersion > 0 && ieVersion <= 7) || !hasXHR;
  var legacy = !unsupported && (legacyIE || !hasWebSocket || !hasPromise);

  if (unsupported) {
    w.location.replace("/?unsupported=1");
  } else if (legacy) {
    w.location.replace("/legacy");
  }
}(window, document));
