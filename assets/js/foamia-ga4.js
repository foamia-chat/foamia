/* Foamia GA4 event layer — public information/product pages only.
 * Never send chat/AI text, search terms, account identifiers, form values or raw URLs.
 */
(function (window, document) {
  'use strict';

  var MEASUREMENT_ID = 'G-XZ2MQVE3PT';
  var OPT_OUT_KEY = 'foamia_ga_optout';
  var started = false;
  var consentInitialized = false;
  var scrollQueued = false;
  var sentDepths = Object.create(null);

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (_) {}
    try {
      var secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = key + '=' + encodeURIComponent(value) + '; Max-Age=31536000; path=/; SameSite=Lax' + secure;
      return true;
    } catch (_) { return false; }
  }
  function storageRemove(key) {
    try { window.localStorage.removeItem(key); } catch (_) {}
    try {
      document.cookie = key + '=; Max-Age=0; path=/; SameSite=Lax';
      return true;
    } catch (_) { return false; }
  }
  function isOptedOut() {
    if (storageGet(OPT_OUT_KEY) === '1') return true;
    try {
      return document.cookie.split(';').some(function (part) {
        return part.trim() === OPT_OUT_KEY + '=1';
      });
    } catch (_) { return false; }
  }
  function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  function cleanPath(path) {
    var value = String(path || '/').split('?')[0].split('#')[0];
    if (!value || value.charAt(0) !== '/') value = '/';
    value = value.replace(/\/{2,}/g, '/');
    if (value.length > 1) value = value.replace(/\/+$/, '');
    return value || '/';
  }

  function getPageGroup() {
    if (document.documentElement.getAttribute('data-ga-page') === 'not_found') return 'not_found';
    var path = cleanPath(window.location.pathname);
    if (path === '/') return 'home';
    if (/^\/products\//.test(path) || path === '/foamspark' || path === '/features') return 'product_info';
    if (/^\/blocks\/(about|guidelines|credits)$/.test(path) || path === '/blocks') return 'blocks_info';
    if (/^\/(faq|guide|contact|tips|troubleshooting|search|glossary)$/.test(path)) return 'help';
    if (/^\/(terms|privacy|cookies|parents|rules|safety|security|accessibility)$/.test(path)) return 'policy';
    if (/^\/(changelog|news|roadmap|status|tech|credits|brand|rooms|sitemap)$/.test(path)) return 'site_info';
    return 'public_info';
  }

  var PAGE_GROUP = getPageGroup();
  function pagePath() {
    return PAGE_GROUP === 'not_found' ? '/404' : cleanPath(window.location.pathname);
  }
  function pageLocation() {
    return window.location.origin + pagePath();
  }
  function safeReferrer() {
    try {
      if (!document.referrer) return '';
      var ref = new URL(document.referrer);
      return ref.origin;
    } catch (_) { return ''; }
  }
  function pageViewParams() {
    return {
      page_title: PAGE_GROUP === 'not_found' ? 'Page not found | Foamia' : document.title,
      page_location: pageLocation(),
      page_path: pagePath(),
      page_referrer: safeReferrer(),
      content_group: PAGE_GROUP
    };
  }

  function clearAnalyticsCookies() {
    var names = document.cookie.split(';').map(function (part) {
      return part.split('=')[0].trim();
    }).filter(function (name) {
      return name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid';
    });
    names.forEach(function (name) {
      document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie = name + '=; Max-Age=0; path=/; domain=' + window.location.hostname + '; SameSite=Lax';
      var parts = window.location.hostname.split('.');
      if (parts.length > 1) {
        var parent = '.' + parts.slice(-2).join('.');
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + parent + '; SameSite=Lax';
      }
    });
  }

  function consentState(analyticsState) {
    window.gtag('consent', consentInitialized ? 'update' : 'default', {
      analytics_storage: analyticsState,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    consentInitialized = true;
  }

  function startTag() {
    if (started || isOptedOut()) return;
    started = true;
    window['ga-disable-' + MEASUREMENT_ID] = false;
    consentState('granted');
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {
      send_page_view: true,
      page_title: document.title,
      page_location: pageLocation(),
      page_path: pagePath(),
      page_referrer: safeReferrer(),
      content_group: PAGE_GROUP,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    (document.head || document.documentElement).appendChild(tag);
  }

  function track(eventName, params) {
    if (isOptedOut() || !started || window['ga-disable-' + MEASUREMENT_ID] === true) return;
    var safe = Object.assign({ content_group: PAGE_GROUP }, params || {});
    window.gtag('event', eventName, safe);
  }

  function destinationKey(url) {
    var path = cleanPath(url.pathname);
    if (path === '/c' || path === '/c/') return 'chat_app';
    if (path === '/ai') return 'foamspark_ai';
    if (path === '/blocks/editor') return 'blocks_editor';
    if (path === '/canvas' || path === '/canvas/') return 'canvas_app';
    if (path === '/foamspark') return 'foamspark_info';
    if (path === '/products/chat') return 'chat_info';
    if (path === '/products/blocks') return 'blocks_info';
    if (path === '/products/canvas') return 'canvas_info';
    if (path === '/blocks') return 'blocks_gallery';
    if (path === '/faq') return 'faq';
    if (path === '/guide') return 'guide';
    if (path === '/contact') return 'contact';
    if (path === '/privacy') return 'privacy';
    if (path === '/terms') return 'terms';
    if (path === '/features') return 'features';
    if (path === '/search') return 'site_search_page';
    if (path === window.location.pathname && url.hash) return 'same_page_section';
    return 'other_internal';
  }

  function linkArea(anchor) {
    if (anchor.closest('footer, .site-foot, .sf-in')) return 'footer';
    if (anchor.closest('header, .site-head, .m-panel, .m-menu, nav')) return 'navigation';
    if (anchor.closest('.fm-card-actions, .fm-overview-item, .card-actions, .product-card')) return 'product_card';
    if (anchor.closest('.final, #finalCta, .hero, .fm-final-actions')) return 'hero_or_final_cta';
    if (anchor.closest('main, .page-sec, section')) return 'content';
    return 'other';
  }

  function safeExternalCategory(hostname) {
    var host = String(hostname || '').toLowerCase().replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'youtu.be' || /\.youtube\.com$/.test(host)) return 'video_platform';
    if (host === 'github.com' || host === 'gitlab.com') return 'code_host';
    if (host === 'discord.com' || host === 'discord.gg') return 'community';
    if (host === 'x.com' || host === 'twitter.com') return 'social';
    if (host === 'google.com' || /\.google\.com$/.test(host) || host === 'googleapis.com' || /\.googleapis\.com$/.test(host)) return 'google_service';
    if (host === 'openai.com' || /\.openai\.com$/.test(host)) return 'ai_service';
    return 'other_external';
  }

  function safeFileType(pathname) {
    var match = String(pathname || '').toLowerCase().match(/\.([a-z0-9]{1,8})$/);
    if (!match) return '';
    var ext = match[1];
    if (ext === 'pdf') return 'pdf';
    if (/^(zip|7z|rar|gz)$/.test(ext)) return 'archive';
    if (/^(doc|docx|txt|md|csv|json|ppt|pptx|xls|xlsx)$/.test(ext)) return 'document';
    if (/^(png|jpe?g|webp|gif|svg)$/.test(ext)) return 'image';
    if (/^(mp4|webm|mov)$/.test(ext)) return 'video';
    if (/^(mp3|wav|ogg|m4a)$/.test(ext)) return 'audio';
    return '';
  }

  function handleLinkClick(event) {
    var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('data-ga-ignore')) return;
    var rawHref = anchor.getAttribute('href') || '';
    var area = linkArea(anchor);
    if (/^mailto:/i.test(rawHref)) {
      track('contact_click', { method: 'email', link_area: area });
      return;
    }
    if (/^tel:/i.test(rawHref)) {
      track('contact_click', { method: 'phone', link_area: area });
      return;
    }
    if (/^javascript:/i.test(rawHref)) return;
    var url;
    try { url = new URL(rawHref, window.location.href); } catch (_) { return; }
    var fileType = safeFileType(url.pathname);
    if ((anchor.hasAttribute && anchor.hasAttribute('download')) || fileType) {
      track('resource_download', { file_type: fileType || 'other', link_area: area });
      return;
    }
    if (url.origin !== window.location.origin) {
      track('external_link_click', { destination_category: safeExternalCategory(url.hostname), link_area: area });
      return;
    }
    var dest = destinationKey(url);
    if (dest === 'chat_app' || dest === 'foamspark_ai' || dest === 'blocks_editor' || dest === 'canvas_app') {
      track('product_start', { product_id: dest, cta_area: area });
    } else {
      track('select_content', { content_type: 'internal_navigation', content_id: dest, link_area: area });
    }
  }

  function installFaqTracking() {
    var details = Array.prototype.slice.call(document.querySelectorAll('details')).filter(function (node) {
      return !node.closest('nav, .m-menu, header, footer, .site-foot');
    });
    details.forEach(function (node, index) {
      node.addEventListener('toggle', function () {
        if (node.open) track('faq_expand', { content_index: index + 1 });
      });
    });
  }

  function checkScrollDepth() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      scrollQueued = false;
      var doc = document.documentElement;
      var height = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0);
      var denominator = Math.max(1, height - window.innerHeight);
      var percent = Math.min(100, Math.round((window.scrollY || window.pageYOffset || 0) / denominator * 100));
      [25, 50, 75].forEach(function (threshold) {
        if (percent >= threshold && !sentDepths[threshold]) {
          sentDepths[threshold] = true;
          track('scroll_depth', { percent_scrolled: threshold });
        }
      });
    });
  }

  function setEnabled(enabled) {
    if (enabled) {
      storageRemove(OPT_OUT_KEY);
      window['ga-disable-' + MEASUREMENT_ID] = false;
      if (!started) {
        startTag();
      } else {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted', ad_storage: 'denied',
          ad_user_data: 'denied', ad_personalization: 'denied'
        });
        window.gtag('event', 'page_view', pageViewParams());
      }
      return true;
    }
    storageSet(OPT_OUT_KEY, '1');
    if (started || consentInitialized) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied'
      });
      consentInitialized = true;
    } else {
      consentState('denied');
    }
    window['ga-disable-' + MEASUREMENT_ID] = true;
    clearAnalyticsCookies();
    return true;
  }

  window.foamiaAnalytics = {
    event: track,
    setEnabled: setEnabled,
    isEnabled: function () { return !isOptedOut(); },
    measurementId: MEASUREMENT_ID
  };

  if (isOptedOut()) {
    window['ga-disable-' + MEASUREMENT_ID] = true;
    consentState('denied');
  } else {
    startTag();
  }

  document.addEventListener('click', handleLinkClick, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      installFaqTracking();
      if (document.documentElement.getAttribute('data-ga-page') === 'not_found') {
        track('page_not_found', { page_group: 'not_found' });
      }
    }, { once: true });
  } else {
    installFaqTracking();
    if (document.documentElement.getAttribute('data-ga-page') === 'not_found') {
      track('page_not_found', { page_group: 'not_found' });
    }
  }
  window.addEventListener('scroll', checkScrollDepth, { passive: true });
})(window, document);
