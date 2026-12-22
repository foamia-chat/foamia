/* Foamia 画像変換 9.1.9.138
   HEIC/HEIF・AVIF・SVG を、判定経路（PNG/JPEG＋実バイト確認）に通せる形へ
   端末内で変換する共通モジュール。必要なときだけ遅延読み込みされる。
   - SVG: サニタイズして <img> として描画し Canvas で PNG 化（スクリプト・外部参照は実行/読み込みされない）
   - AVIF: ブラウザ標準デコード＋Canvas で JPEG 化（非対応ブラウザでは理由を表示）
   - HEIC/HEIF: heic2any（libheif WASM, MIT）を HEIC 選択時のみ遅延読み込みして JPEG 化
*/
(function () {
  'use strict';
  if (window.FoamiaImageConvert) return;

  var CONVERTIBLE = ['image/heic', 'image/heif', 'image/avif', 'image/svg+xml', 'image/tiff', 'image/x-icon', 'image/vnd.microsoft.icon', 'image/jxl', 'image/qoi', 'image/x-tga', 'image/x-portable-pixmap', 'image/vnd.adobe.photoshop', 'image/x-dds', 'image/x-pcx', 'image/x-xbitmap', 'image/x-xpixmap', 'image/vnd.radiance', 'image/vnd.wap.wbmp', 'image/x-sun-raster', 'image/x-sgi'];
  var HEIC_BRANDS = ['heic', 'heix', 'hevc', 'heim', 'heis', 'hevm', 'hevs', 'mif1', 'mif2', 'msf1', 'heif'];
  var AVIF_BRANDS = ['avif', 'avis'];

  function brandAt(b, off) {
    return String.fromCharCode(b[off] || 0, b[off + 1] || 0, b[off + 2] || 0, b[off + 3] || 0);
  }

  /* 実バイトで形式を判定する。拡張子・MIME は信用しない。 */
  async function sniff(file) {
    try {
      var head = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
      if (head.length >= 3 && head[0] === 255 && head[1] === 216 && head[2] === 255) return 'image/jpeg';
      if (head.length >= 8 && head[0] === 137 && head[1] === 80 && head[2] === 78 && head[3] === 71) return 'image/png';
      if (head.length >= 12 && brandAt(head, 0) === 'RIFF' && brandAt(head, 8) === 'WEBP') return 'image/webp';
      if (head.length >= 6 && brandAt(head, 0).slice(0, 3) === 'GIF') return 'image/gif';
      if (head.length >= 2 && head[0] === 66 && head[1] === 77) return 'image/bmp';
      /* ISO-BMFF (HEIC/HEIF/AVIF): 先頭ボックスが ftyp で、ブランドで判別する */
      if (head.length >= 12 && brandAt(head, 4) === 'ftyp') {
        var brands = [brandAt(head, 8)];
        var boxSize = (head[0] << 24) | (head[1] << 16) | (head[2] << 8) | head[3];
        var limit = Math.min(head.length, boxSize > 0 ? boxSize : 64);
        for (var i = 16; i + 4 <= limit; i += 4) brands.push(brandAt(head, i));
        if (brands.some(function (x) { return AVIF_BRANDS.indexOf(x) >= 0; })) return 'image/avif';
        if (brands.some(function (x) { return HEIC_BRANDS.indexOf(x) >= 0; })) return 'image/heic';
        return '';
      }
      if (head.length >= 4 && ((head[0] === 0x49 && head[1] === 0x49 && head[2] === 42 && head[3] === 0) || (head[0] === 0x4D && head[1] === 0x4D && head[2] === 0 && head[3] === 42) || (head[0] === 0x49 && head[1] === 0x49 && head[2] === 43 && head[3] === 0))) return 'image/tiff';
      var extEarly = (String(file.name || '').match(/\.([a-z0-9]+)$/i) || ['', ''])[1].toLowerCase();
      if ((extEarly === 'tga' || extEarly === 'icb' || extEarly === 'vda' || extEarly === 'vst') && head.length >= 18 && [1, 2, 3, 9, 10, 11].indexOf(head[2]) >= 0 && [8, 15, 16, 24, 32].indexOf(head[16]) >= 0) return 'image/x-tga';
      if (head.length >= 6 && head[0] === 0 && head[1] === 0 && (head[2] === 1 || head[2] === 2) && head[3] === 0 && (head[4] | (head[5] << 8)) > 0) return 'image/x-icon';
      if (head.length >= 2 && head[0] === 0xFF && head[1] === 0x0A) return 'image/jxl';
      if (head.length >= 12 && brandAt(head, 4) === 'JXL ') return 'image/jxl';
      if (head.length >= 4 && brandAt(head, 0) === 'qoif') return 'image/qoi';
      if (head.length >= 4 && brandAt(head, 0) === '8BPS') return 'image/vnd.adobe.photoshop';
      if (head.length >= 4 && brandAt(head, 0) === 'DDS ') return 'image/x-dds';
      if (head.length >= 4 && head[0] === 0x59 && head[1] === 0xA6 && head[2] === 0x6A && head[3] === 0x95) return 'image/x-sun-raster';
      if (head.length >= 2 && head[0] === 0x01 && head[1] === 0xDA) return 'image/x-sgi';
      /* SVG: XML宣言・コメント・DOCTYPE の後に <svg が来るテキスト */
      var text = '';
      try { text = new TextDecoder('utf-8', { fatal: false }).decode(head); } catch (e) { text = ''; }
      var stripped = text.replace(/^\uFEFF/, '')
        .replace(/<\?xml[\s\S]*?\?>/g, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<!DOCTYPE[^>]*(\[[\s\S]*?\])?\s*>/gi, '')
        .trimStart();
      if (/^<svg[\s>]/i.test(stripped)) return 'image/svg+xml';
      if (/^P[1-7][\s#]/.test(stripped)) return 'image/x-portable-pixmap';
      if (/^#\?(RADIANCE|RGBE)/.test(stripped)) return 'image/vnd.radiance';
      if (/_width\s+\d+/.test(text) && /_bits\s*\[\]/.test(text)) return 'image/x-xbitmap';
      if (/\/\* XPM \*\//.test(text) || /static\s+char\s*\*\s*\w+\s*\[\]/.test(text)) return 'image/x-xpixmap';
      /* マジックナンバーの弱い形式は拡張子＋構造の妥当性で判定し、デコード時に検証する */
      var ext = (String(file.name || '').match(/\.([a-z0-9]+)$/i) || ['', ''])[1].toLowerCase();
      if (ext === 'tga' || ext === 'icb' || ext === 'vda' || ext === 'vst') {
        if (head.length >= 18 && [1, 2, 3, 9, 10, 11].indexOf(head[2]) >= 0 && [8, 15, 16, 24, 32].indexOf(head[16]) >= 0) return 'image/x-tga';
      }
      if (ext === 'pcx' && head.length >= 4 && head[0] === 0x0A && [0, 2, 3, 4, 5].indexOf(head[1]) >= 0 && head[2] === 1) return 'image/x-pcx';
      if (ext === 'wbmp' && head.length >= 4 && head[0] === 0 && !(head[1] & 0x80)) return 'image/vnd.wap.wbmp';
      if ((ext === 'jxl') && head.length >= 2) return 'image/jxl';
      return '';
    } catch (e) { return ''; }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { s.remove(); reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }

  var heicLibPromise = null;
  function loadHeicLib() {
    if (typeof window.heic2any === 'function') return Promise.resolve();
    if (!heicLibPromise) {
      heicLibPromise = loadScript('/app/vendor/heic2any.min.js')
        .catch(function () { return loadScript('https://foamia.web.app/app/vendor/heic2any.min.js'); })
        .then(function () {
          if (typeof window.heic2any !== 'function') throw new Error('HEIC変換ライブラリを読み込めませんでした。通信環境を確認して、もう一度お試しください。');
        })
        .catch(function (e) { heicLibPromise = null; throw e; });
    }
    return heicLibPromise;
  }

  function renamed(file, ext) {
    var name = String((file && file.name) || 'image').replace(/\.[a-z0-9]+$/i, '') || 'image';
    return name + ext;
  }

  function canvasToFile(canvas, type, quality, name) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (!blob) { reject(new Error('画像を変換できませんでした。')); return; }
        resolve(new File([blob], name, { type: type }));
      }, type, quality);
    });
  }

  function loadImage(blob) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () { resolve({ img: img, url: url }); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('画像を開けませんでした。')); };
      img.src = url;
    });
  }

  /* SVG を安全化する。<img> として読む時点でスクリプト・外部参照は無効だが、
     念のため script / foreignObject / イベント属性 / 外部参照を取り除く。 */
  function sanitizeSvg(text) {
    var out = String(text)
      .replace(/<script[\s\S]*?(?:<\/script\s*>|\/>)/gi, '')
      .replace(/<foreignObject[\s\S]*?(?:<\/foreignObject\s*>|\/>)/gi, '')
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\s(?:xlink:href|href|src)\s*=\s*("(?!\s*(?:#|data:image\/))[^"]*"|'(?!\s*(?:#|data:image\/))[^']*')/gi, '')
      .replace(/url\(\s*(?!#)[^)]*\)/gi, 'none')
      .replace(/@import[^;]+;/gi, '');
    /* width/height が無い SVG はブラウザ既定サイズになるため、viewBox から明示する */
    var svgTag = out.match(/<svg\b[^>]*>/i);
    if (svgTag) {
      var tag = svgTag[0];
      var hasW = /\bwidth\s*=/i.test(tag), hasH = /\bheight\s*=/i.test(tag);
      if (!hasW || !hasH) {
        var vb = tag.match(/viewBox\s*=\s*"([\d\s.,-]+)"/i);
        var w = 1024, h = 1024;
        if (vb) {
          var parts = vb[1].trim().split(/[\s,]+/).map(Number);
          if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) { w = parts[2]; h = parts[3]; }
        }
        var scale = Math.min(1, 2048 / Math.max(w, h));
        var nw = Math.max(1, Math.round(w * scale)), nh = Math.max(1, Math.round(h * scale));
        var newTag = tag.replace(/<svg/i, '<svg width="' + nw + '" height="' + nh + '"');
        out = out.replace(tag, newTag);
      }
    }
    return out;
  }

  async function convertSvg(file) {
    if (file.size > 5 * 1024 * 1024) throw new Error('SVGファイルが大きすぎます（5MB以下にしてください）。');
    var text = await file.text();
    if (!/<svg[\s>]/i.test(text)) throw new Error('SVGとして読み取れませんでした。');
    var clean = sanitizeSvg(text);
    var loaded = await loadImage(new Blob([clean], { type: 'image/svg+xml' }));
    try {
      var w = loaded.img.naturalWidth || 1024, h = loaded.img.naturalHeight || 1024;
      var scale = Math.min(1, 2048 / Math.max(w, h));
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      var ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('画像を変換できませんでした。');
      ctx.drawImage(loaded.img, 0, 0, canvas.width, canvas.height);
      return await canvasToFile(canvas, 'image/png', undefined, renamed(file, '.png'));
    } finally { URL.revokeObjectURL(loaded.url); }
  }

  async function convertAvif(file) {
    var loaded;
    try {
      loaded = await loadImage(file);
    } catch (e) {
      throw new Error('このブラウザーはAVIFの表示に対応していないため変換できません。JPEG・PNG等に変換してから選んでください。');
    }
    try {
      var w = loaded.img.naturalWidth, h = loaded.img.naturalHeight;
      if (!w || !h) throw new Error('AVIF画像を開けませんでした。');
      var scale = Math.min(1, 4096 / Math.max(w, h));
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      var ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('画像を変換できませんでした。');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(loaded.img, 0, 0, canvas.width, canvas.height);
      return await canvasToFile(canvas, 'image/jpeg', 0.92, renamed(file, '.jpg'));
    } finally { URL.revokeObjectURL(loaded.url); }
  }

  async function convertHeic(file) {
    await loadHeicLib();
    var result;
    try {
      result = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
    } catch (e) {
      throw new Error('HEIC画像を変換できませんでした。JPEG等に変換してから選んでください。');
    }
    var blob = Array.isArray(result) ? result[0] : result;
    if (!blob) throw new Error('HEIC画像を変換できませんでした。');
    return new File([blob], renamed(file, '.jpg'), { type: 'image/jpeg' });
  }


  /* ===== 追加形式のデコーダ（9.1.9.133） =====
     TIFF/JPEG XL は軽量デコーダを遅延読み込み、それ以外は自前デコード。
     いずれも RGBA へ展開して PNG 化し、既存の判定経路へ通す。 */
  function checkDims(w, h) {
    if (!w || !h || w > 20000 || h > 20000 || w * h > 40000000) throw new Error('画像の解像度が大きすぎるか、不正な画像です。');
  }
  async function rgbaToFile(rgba, w, h, file) {
    checkDims(w, h);
    var src = document.createElement('canvas'); src.width = w; src.height = h;
    var sctx = src.getContext('2d');
    if (!sctx) throw new Error('画像を変換できませんでした。');
    sctx.putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
    var scale = Math.min(1, 4096 / Math.max(w, h));
    if (scale >= 1) return canvasToFile(src, 'image/png', undefined, renamed(file, '.png'));
    var dst = document.createElement('canvas');
    dst.width = Math.max(1, Math.round(w * scale)); dst.height = Math.max(1, Math.round(h * scale));
    var dctx = dst.getContext('2d'); dctx.imageSmoothingQuality = 'high';
    dctx.drawImage(src, 0, 0, dst.width, dst.height);
    return canvasToFile(dst, 'image/png', undefined, renamed(file, '.png'));
  }
  async function fileBytes(file) { return new Uint8Array(await file.arrayBuffer()); }

  function decodeQoi(b) {
    if (b.length < 22) throw new Error('QOI画像を開けませんでした。');
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var w = dv.getUint32(4), h = dv.getUint32(8), channels = b[12];
    checkDims(w, h);
    var rgba = new Uint8ClampedArray(w * h * 4);
    var index = new Uint8Array(64 * 4);
    var r = 0, g = 0, bl = 0, a = 255, pos = 14, run = 0;
    for (var i = 0; i < w * h; i++) {
      if (run > 0) { run--; }
      else if (pos < b.length - 8) {
        var b1 = b[pos++];
        if (b1 === 0xFE) { r = b[pos++]; g = b[pos++]; bl = b[pos++]; }
        else if (b1 === 0xFF) { r = b[pos++]; g = b[pos++]; bl = b[pos++]; a = b[pos++]; }
        else if ((b1 & 0xC0) === 0x00) { var idx = (b1 & 0x3F) * 4; r = index[idx]; g = index[idx + 1]; bl = index[idx + 2]; a = index[idx + 3]; }
        else if ((b1 & 0xC0) === 0x40) { r = (r + ((b1 >> 4 & 3) - 2)) & 255; g = (g + ((b1 >> 2 & 3) - 2)) & 255; bl = (bl + ((b1 & 3) - 2)) & 255; }
        else if ((b1 & 0xC0) === 0x80) {
          var b2 = b[pos++], dg = (b1 & 0x3F) - 32;
          r = (r + dg + ((b2 >> 4) - 8)) & 255; g = (g + dg) & 255; bl = (bl + dg + ((b2 & 15) - 8)) & 255;
        } else { run = b1 & 0x3F; }
        var hash = ((r * 3 + g * 5 + bl * 7 + a * 11) % 64) * 4;
        index[hash] = r; index[hash + 1] = g; index[hash + 2] = bl; index[hash + 3] = a;
      }
      rgba[i * 4] = r; rgba[i * 4 + 1] = g; rgba[i * 4 + 2] = bl; rgba[i * 4 + 3] = channels === 4 ? a : 255;
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeTga(b) {
    if (b.length < 18) throw new Error('TGA画像を開けませんでした。');
    var idLen = b[0], cmapType = b[1], type = b[2];
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var cmapStart = dv.getUint16(3, true), cmapLen = dv.getUint16(5, true), cmapDepth = b[7];
    var w = dv.getUint16(12, true), h = dv.getUint16(14, true), bpp = b[16], desc = b[17];
    checkDims(w, h);
    if ([1, 2, 3, 9, 10, 11].indexOf(type) < 0) throw new Error('このTGA形式には対応していません。');
    var pos = 18 + idLen;
    var palette = [];
    if (cmapType) {
      var cmapBytes = Math.ceil(cmapDepth / 8);
      for (var i = 0; i < cmapLen; i++) {
        var o = pos + i * cmapBytes;
        if (cmapDepth === 32) palette.push([b[o + 2], b[o + 1], b[o], b[o + 3]]);
        else if (cmapDepth === 24) palette.push([b[o + 2], b[o + 1], b[o], 255]);
        else if (cmapDepth === 16 || cmapDepth === 15) {
          var v = b[o] | (b[o + 1] << 8);
          palette.push([((v >> 10) & 31) * 255 / 31, ((v >> 5) & 31) * 255 / 31, (v & 31) * 255 / 31, (v & 0x8000) ? 255 : 255]);
        } else palette.push([0, 0, 0, 255]);
      }
      pos += cmapLen * cmapBytes;
    }
    var bytesPerPx = Math.ceil(bpp / 8);
    var rgba = new Uint8ClampedArray(w * h * 4);
    var rle = type >= 9, total = w * h, px = 0;
    function readPx(o) {
      if (type === 3 || type === 11) return [b[o], b[o], b[o], bpp === 16 ? b[o + 1] : 255];
      if (type === 1 || type === 9) {
        var idx = bpp === 16 ? (b[o] | (b[o + 1] << 8)) : b[o];
        return palette[idx - cmapStart] || [0, 0, 0, 255];
      }
      if (bpp === 32) return [b[o + 2], b[o + 1], b[o], b[o + 3]];
      if (bpp === 24) return [b[o + 2], b[o + 1], b[o], 255];
      if (bpp === 16 || bpp === 15) {
        var v2 = b[o] | (b[o + 1] << 8);
        return [((v2 >> 10) & 31) * 255 / 31, ((v2 >> 5) & 31) * 255 / 31, (v2 & 31) * 255 / 31, 255];
      }
      if (bpp === 8) return [b[o], b[o], b[o], 255];
      throw new Error('このTGA形式には対応していません。');
    }
    while (px < total && pos < b.length) {
      var count = 1, isRle = false;
      if (rle) { var header = b[pos++]; count = (header & 0x7F) + 1; isRle = !!(header & 0x80); }
      if (isRle) {
        var c = readPx(pos); pos += bytesPerPx;
        for (var k = 0; k < count && px < total; k++, px++) rgba.set(c, px * 4);
      } else {
        for (var k2 = 0; k2 < count && px < total; k2++, px++) { rgba.set(readPx(pos), px * 4); pos += bytesPerPx; }
      }
    }
    /* 原点: bit5=上から, bit4=右から。既定は下から左 */
    var topOrigin = !!(desc & 0x20), rightOrigin = !!(desc & 0x10);
    if (!topOrigin || rightOrigin) {
      var out = new Uint8ClampedArray(rgba.length);
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var sx = rightOrigin ? (w - 1 - x) : x, sy = topOrigin ? y : (h - 1 - y);
        out.set(rgba.subarray((sy * w + sx) * 4, (sy * w + sx) * 4 + 4), (y * w + x) * 4);
      }
      rgba = out;
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodePnm(b) {
    var text = new TextDecoder('latin1').decode(b.subarray(0, Math.min(b.length, 65536)));
    var magic = text.slice(0, 2);
    if (magic === 'P7') {
      var end = text.indexOf('ENDHDR');
      if (end < 0) throw new Error('PAM画像を開けませんでした。');
      var header = text.slice(0, end);
      var get = function (k) { var m = header.match(new RegExp(k + '\\s+(\\d+)')); return m ? +m[1] : 0; };
      var w7 = get('WIDTH'), h7 = get('HEIGHT'), depth = get('DEPTH'), maxval7 = get('MAXVAL') || 255;
      checkDims(w7, h7);
      var start7 = end + 6;
      while (start7 < b.length && (b[start7] === 10 || b[start7] === 13)) start7++;
      var rgba7 = new Uint8ClampedArray(w7 * h7 * 4);
      var bps7 = maxval7 > 255 ? 2 : 1;
      for (var i7 = 0; i7 < w7 * h7; i7++) {
        var vals = [];
        for (var d7 = 0; d7 < depth; d7++) {
          var o7 = start7 + (i7 * depth + d7) * bps7;
          vals.push((bps7 === 2 ? ((b[o7] << 8) | b[o7 + 1]) : b[o7]) * 255 / maxval7);
        }
        if (depth === 1) rgba7.set([vals[0], vals[0], vals[0], 255], i7 * 4);
        else if (depth === 2) rgba7.set([vals[0], vals[0], vals[0], vals[1]], i7 * 4);
        else if (depth === 3) rgba7.set([vals[0], vals[1], vals[2], 255], i7 * 4);
        else rgba7.set([vals[0], vals[1], vals[2], vals[3]], i7 * 4);
      }
      return { rgba: rgba7, w: w7, h: h7 };
    }
    var kind = +magic[1];
    if (!(kind >= 1 && kind <= 6)) throw new Error('PNM画像を開けませんでした。');
    var pos = 2, tokens = [];
    while (tokens.length < (kind === 1 || kind === 4 ? 2 : 3) && pos < b.length) {
      var ch = b[pos];
      if (ch === 35) { while (pos < b.length && b[pos] !== 10) pos++; }
      else if (ch === 32 || ch === 9 || ch === 10 || ch === 13) pos++;
      else { var s = pos; while (pos < b.length && ![32, 9, 10, 13].includes(b[pos])) pos++; tokens.push(+new TextDecoder().decode(b.subarray(s, pos))); }
    }
    pos++; /* 区切りの空白1つ */
    var w = tokens[0], h = tokens[1], maxval = kind === 1 || kind === 4 ? 1 : tokens[2];
    checkDims(w, h);
    var rgba = new Uint8ClampedArray(w * h * 4);
    var channels = (kind === 3 || kind === 6) ? 3 : 1;
    if (kind <= 3) { /* ASCII */
      var nums = new TextDecoder().decode(b.subarray(pos)).trim().split(/\s+/).map(Number);
      for (var i = 0; i < w * h; i++) {
        if (channels === 3) rgba.set([nums[i * 3] * 255 / maxval, nums[i * 3 + 1] * 255 / maxval, nums[i * 3 + 2] * 255 / maxval, 255], i * 4);
        else { var v = kind === 1 ? (nums[i] ? 0 : 255) : nums[i] * 255 / maxval; rgba.set([v, v, v, 255], i * 4); }
      }
    } else if (kind === 4) { /* PBM binary */
      var rowBytes = Math.ceil(w / 8);
      for (var y4 = 0; y4 < h; y4++) for (var x4 = 0; x4 < w; x4++) {
        var bit = (b[pos + y4 * rowBytes + (x4 >> 3)] >> (7 - (x4 & 7))) & 1;
        var vv = bit ? 0 : 255;
        rgba.set([vv, vv, vv, 255], (y4 * w + x4) * 4);
      }
    } else {
      var bps = maxval > 255 ? 2 : 1;
      for (var i5 = 0; i5 < w * h; i5++) {
        var vals5 = [];
        for (var d5 = 0; d5 < channels; d5++) {
          var o5 = pos + (i5 * channels + d5) * bps;
          vals5.push((bps === 2 ? ((b[o5] << 8) | b[o5 + 1]) : b[o5]) * 255 / maxval);
        }
        if (channels === 3) rgba.set([vals5[0], vals5[1], vals5[2], 255], i5 * 4);
        else rgba.set([vals5[0], vals5[0], vals5[0], 255], i5 * 4);
      }
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodePsd(b) {
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (b.length < 26 || dv.getUint16(4) !== 1) throw new Error('このPSD形式には対応していません。');
    var channels = dv.getUint16(12), h = dv.getUint32(14), w = dv.getUint32(18), depth = dv.getUint16(22), mode = dv.getUint16(24);
    checkDims(w, h);
    if (depth !== 8 || [1, 3, 4].indexOf(mode) < 0) throw new Error('8ビットのRGB/グレースケール/CMYK PSDのみ対応しています。');
    var pos = 26;
    pos += 4 + dv.getUint32(pos); /* color mode data */
    pos += 4 + dv.getUint32(pos); /* image resources */
    pos += 4 + dv.getUint32(pos); /* layer and mask info */
    var compression = dv.getUint16(pos); pos += 2;
    var planes = [];
    var planeSize = w * h;
    if (compression === 0) {
      for (var c = 0; c < channels; c++) { planes.push(b.subarray(pos, pos + planeSize)); pos += planeSize; }
    } else if (compression === 1) {
      var rowCounts = [];
      for (var c2 = 0; c2 < channels * h; c2++) rowCounts.push(dv.getUint16(pos + c2 * 2));
      pos += channels * h * 2;
      for (var c3 = 0; c3 < channels; c3++) {
        var plane = new Uint8Array(planeSize), outPos = 0;
        for (var y = 0; y < h; y++) {
          var rowEnd = pos + rowCounts[c3 * h + y], rowOut = y * w;
          while (pos < rowEnd) {
            var n = b[pos++] << 24 >> 24;
            if (n >= 0) { plane.set(b.subarray(pos, pos + n + 1), rowOut); pos += n + 1; rowOut += n + 1; }
            else if (n !== -128) { plane.fill(b[pos++], rowOut, rowOut + (-n + 1)); rowOut += -n + 1; }
          }
          pos = rowEnd;
        }
        planes.push(plane);
      }
    } else throw new Error('このPSD圧縮形式には対応していません。');
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var i = 0; i < planeSize; i++) {
      if (mode === 1) rgba.set([planes[0][i], planes[0][i], planes[0][i], channels > 1 ? planes[1][i] : 255], i * 4);
      else if (mode === 3) rgba.set([planes[0][i], planes[1][i], planes[2][i], channels > 3 ? planes[3][i] : 255], i * 4);
      else { /* CMYK (Adobeは反転保存) */
        var cc = 255 - planes[0][i], mm = 255 - planes[1][i], yy = 255 - planes[2][i], kk = 255 - planes[3][i];
        rgba.set([255 - Math.min(255, cc + kk), 255 - Math.min(255, mm + kk), 255 - Math.min(255, yy + kk), 255], i * 4);
      }
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeDds(b) {
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var h = dv.getUint32(12, true), w = dv.getUint32(16, true);
    checkDims(w, h);
    var pfFlags = dv.getUint32(80, true);
    var fourcc = String.fromCharCode(b[84], b[85], b[86], b[87]);
    var rgba = new Uint8ClampedArray(w * h * 4);
    var dataPos = 128;
    if ((pfFlags & 0x4) && /^DXT[135]$/.test(fourcc)) {
      var blockSize = fourcc === 'DXT1' ? 8 : 16;
      function rgb565(v) { return [((v >> 11) & 31) * 255 / 31, ((v >> 5) & 63) * 255 / 63, (v & 31) * 255 / 31]; }
      for (var by = 0; by < Math.ceil(h / 4); by++) for (var bx = 0; bx < Math.ceil(w / 4); bx++) {
        var o = dataPos + (by * Math.ceil(w / 4) + bx) * blockSize;
        var alphas = new Array(16).fill(255);
        var colorOff = o;
        if (fourcc === 'DXT3') {
          for (var i3 = 0; i3 < 8; i3++) { alphas[i3 * 2] = (b[o + i3] & 15) * 17; alphas[i3 * 2 + 1] = (b[o + i3] >> 4) * 17; }
          colorOff = o + 8;
        } else if (fourcc === 'DXT5') {
          var a0 = b[o], a1 = b[o + 1], at = [a0, a1];
          if (a0 > a1) for (var ai = 1; ai < 7; ai++) at.push(Math.round(((7 - ai) * a0 + ai * a1) / 7));
          else { for (var ai2 = 1; ai2 < 5; ai2++) at.push(Math.round(((5 - ai2) * a0 + ai2 * a1) / 5)); at.push(0, 255); }
          var bits = 0n;
          for (var bi = 0; bi < 6; bi++) bits |= BigInt(b[o + 2 + bi]) << BigInt(bi * 8);
          for (var i5 = 0; i5 < 16; i5++) alphas[i5] = at[Number((bits >> BigInt(i5 * 3)) & 7n)];
          colorOff = o + 8;
        }
        var c0 = dv.getUint16(colorOff, true), c1 = dv.getUint16(colorOff + 2, true);
        var col0 = rgb565(c0), col1 = rgb565(c1), colors;
        if (c0 > c1 || fourcc !== 'DXT1') colors = [col0, col1,
          col0.map(function (v, i) { return (2 * v + col1[i]) / 3; }),
          col0.map(function (v, i) { return (v + 2 * col1[i]) / 3; })];
        else colors = [col0, col1, col0.map(function (v, i) { return (v + col1[i]) / 2; }), [0, 0, 0]];
        var idxBits = dv.getUint32(colorOff + 4, true);
        for (var py = 0; py < 4; py++) for (var px = 0; px < 4; px++) {
          var x = bx * 4 + px, y = by * 4 + py;
          if (x >= w || y >= h) continue;
          var sel = (idxBits >> ((py * 4 + px) * 2)) & 3;
          var alpha = (fourcc === 'DXT1' && c0 <= c1 && sel === 3) ? 0 : alphas[py * 4 + px];
          rgba.set([colors[sel][0], colors[sel][1], colors[sel][2], alpha], (y * w + x) * 4);
        }
      }
      return { rgba: rgba, w: w, h: h };
    }
    var bitCount = dv.getUint32(88, true);
    var masks = [dv.getUint32(92, true), dv.getUint32(96, true), dv.getUint32(100, true), dv.getUint32(104, true)];
    if ([16, 24, 32].indexOf(bitCount) < 0) throw new Error('このDDS形式には対応していません。');
    var bytesPerPx = bitCount / 8;
    function extract(val, mask) {
      if (!mask) return 255;
      var shift = 0; while (!((mask >> shift) & 1)) shift++;
      var max = mask >> shift;
      return ((val & mask) >> shift) * 255 / max;
    }
    for (var i = 0; i < w * h; i++) {
      var val = 0;
      for (var bb = 0; bb < bytesPerPx; bb++) val |= b[dataPos + i * bytesPerPx + bb] << (bb * 8);
      rgba.set([extract(val, masks[0]), extract(val, masks[1]), extract(val, masks[2]), masks[3] ? extract(val, masks[3]) : 255], i * 4);
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodePcx(b) {
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var bpp = b[3], xmin = dv.getUint16(4, true), ymin = dv.getUint16(6, true);
    var xmax = dv.getUint16(8, true), ymax = dv.getUint16(10, true);
    var planes = b[65], bytesPerLine = dv.getUint16(66, true);
    var w = xmax - xmin + 1, h = ymax - ymin + 1;
    checkDims(w, h);
    var palette = [];
    if (b.length >= 769 && b[b.length - 769] === 0x0C) {
      for (var i = 0; i < 256; i++) { var o = b.length - 768 + i * 3; palette.push([b[o], b[o + 1], b[o + 2]]); }
    } else {
      for (var i2 = 0; i2 < 16; i2++) { var o2 = 16 + i2 * 3; palette.push([b[o2], b[o2 + 1], b[o2 + 2]]); }
    }
    var pos = 128;
    var scan = new Uint8Array(planes * bytesPerLine * h);
    var outPos = 0;
    while (outPos < scan.length && pos < b.length) {
      var v = b[pos++];
      if ((v & 0xC0) === 0xC0) { var count = v & 0x3F, val = b[pos++]; scan.fill(val, outPos, outPos + count); outPos += count; }
      else scan[outPos++] = v;
    }
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var rowBase = y * planes * bytesPerLine;
      if (planes >= 3 && bpp === 8) {
        rgba.set([scan[rowBase + x], scan[rowBase + bytesPerLine + x], scan[rowBase + bytesPerLine * 2 + x], planes >= 4 ? scan[rowBase + bytesPerLine * 3 + x] : 255], (y * w + x) * 4);
      } else if (planes === 1 && bpp === 8) {
        var c = palette[scan[rowBase + x]] || [0, 0, 0];
        rgba.set([c[0], c[1], c[2], 255], (y * w + x) * 4);
      } else if (bpp === 1) {
        if (planes === 1) {
          var bit = (scan[rowBase + (x >> 3)] >> (7 - (x & 7))) & 1;
          var c1 = palette[bit] || [bit ? 255 : 0, bit ? 255 : 0, bit ? 255 : 0];
          rgba.set([c1[0], c1[1], c1[2], 255], (y * w + x) * 4);
        } else {
          var idx = 0;
          for (var p = 0; p < planes; p++) idx |= ((scan[rowBase + p * bytesPerLine + (x >> 3)] >> (7 - (x & 7))) & 1) << p;
          var c2 = palette[idx] || [0, 0, 0];
          rgba.set([c2[0], c2[1], c2[2], 255], (y * w + x) * 4);
        }
      } else throw new Error('このPCX形式には対応していません。');
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeXbm(text) {
    var wm = text.match(/_width\s+(\d+)/), hm = text.match(/_height\s+(\d+)/);
    if (!wm || !hm) throw new Error('XBM画像を開けませんでした。');
    var w = +wm[1], h = +hm[1]; checkDims(w, h);
    var bytes = (text.match(/0x[0-9a-fA-F]+/g) || []).map(function (s) { return parseInt(s, 16); });
    var rowBytes = Math.ceil(w / 8);
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var bit = (bytes[y * rowBytes + (x >> 3)] >> (x & 7)) & 1;
      var v = bit ? 0 : 255;
      rgba.set([v, v, v, 255], (y * w + x) * 4);
    }
    return { rgba: rgba, w: w, h: h };
  }

  function cssColor(name) {
    if (/^none$/i.test(name)) return [0, 0, 0, 0];
    var c = document.createElement('canvas').getContext('2d');
    c.fillStyle = '#000'; c.fillStyle = name;
    var v = c.fillStyle;
    var m = v.match(/^#([0-9a-f]{6})$/i);
    if (m) { var n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255, 255]; }
    m = v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 255 : Math.round(+m[4] * 255)];
    return [0, 0, 0, 255];
  }
  function decodeXpm(text) {
    var strings = [];
    var re = /"((?:[^"\\]|\\.)*)"/g, m;
    while ((m = re.exec(text))) strings.push(m[1]);
    if (!strings.length) throw new Error('XPM画像を開けませんでした。');
    var head = strings[0].trim().split(/\s+/).map(Number);
    var w = head[0], h = head[1], ncolors = head[2], cpp = head[3];
    checkDims(w, h);
    var colors = {};
    for (var i = 0; i < ncolors; i++) {
      var line = strings[1 + i] || '';
      var key = line.slice(0, cpp);
      var cm = line.slice(cpp).match(/\bc\s+(\S+)/);
      colors[key] = cssColor(cm ? cm[1] : 'black');
    }
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var y = 0; y < h; y++) {
      var row = strings[1 + ncolors + y] || '';
      for (var x = 0; x < w; x++) {
        var c = colors[row.slice(x * cpp, (x + 1) * cpp)] || [0, 0, 0, 255];
        rgba.set(c, (y * w + x) * 4);
      }
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeHdr(b) {
    var text = new TextDecoder('latin1').decode(b.subarray(0, Math.min(b.length, 8192)));
    var resMatch = text.match(/\n([+-]Y)\s+(\d+)\s+([+-]X)\s+(\d+)\n/);
    if (!resMatch) throw new Error('HDR画像を開けませんでした。');
    var h = +resMatch[2], w = +resMatch[4];
    checkDims(w, h);
    var pos = text.indexOf(resMatch[0]) + resMatch[0].length;
    var rgba = new Uint8ClampedArray(w * h * 4);
    var scan = new Uint8Array(w * 4);
    for (var y = 0; y < h; y++) {
      if (w >= 8 && w < 32768 && b[pos] === 2 && b[pos + 1] === 2 && !(b[pos + 2] & 0x80)) {
        var scanW = (b[pos + 2] << 8) | b[pos + 3]; pos += 4;
        for (var ch = 0; ch < 4; ch++) {
          var x = 0;
          while (x < scanW) {
            var count = b[pos++];
            if (count > 128) { var val = b[pos++]; for (var k = 0; k < count - 128; k++) scan[(x++) * 4 + ch] = val; }
            else for (var k2 = 0; k2 < count; k2++) scan[(x++) * 4 + ch] = b[pos++];
          }
        }
      } else {
        scan.set(b.subarray(pos, pos + w * 4)); pos += w * 4;
      }
      var yy = resMatch[1] === '-Y' ? y : (h - 1 - y);
      for (var x2 = 0; x2 < w; x2++) {
        var xx = resMatch[3] === '+X' ? x2 : (w - 1 - x2);
        var e = scan[x2 * 4 + 3];
        var f = e ? Math.pow(2, e - 136) : 0;
        /* 簡易トーンマップ */
        function tm(v) { var l = v * f; return Math.round(255 * Math.pow(l / (1 + l), 1 / 2.2)); }
        rgba.set([tm(scan[x2 * 4]), tm(scan[x2 * 4 + 1]), tm(scan[x2 * 4 + 2]), 255], (yy * w + xx) * 4);
      }
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeWbmp(b) {
    var pos = 0;
    function varint() { var v = 0; while (pos < b.length) { var c = b[pos++]; v = (v << 7) | (c & 0x7F); if (!(c & 0x80)) break; } return v; }
    if (b[pos++] !== 0) throw new Error('WBMP画像を開けませんでした。');
    var fix = b[pos++];
    if (fix & 0x80) throw new Error('このWBMP形式には対応していません。');
    var w = varint(), h = varint(); checkDims(w, h);
    var rowBytes = Math.ceil(w / 8);
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var bit = (b[pos + y * rowBytes + (x >> 3)] >> (7 - (x & 7))) & 1;
      var v = bit ? 255 : 0;
      rgba.set([v, v, v, 255], (y * w + x) * 4);
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeRas(b) {
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var w = dv.getUint32(4), h = dv.getUint32(8), depth = dv.getUint32(12);
    var mapType = dv.getUint32(24), mapLen = dv.getUint32(28);
    checkDims(w, h);
    var palette = [];
    if (mapType === 1 && mapLen) {
      var n = mapLen / 3;
      for (var i = 0; i < n; i++) palette.push([b[32 + i], b[32 + n + i], b[32 + 2 * n + i]]);
    }
    var pos = 32 + mapLen;
    var rgba = new Uint8ClampedArray(w * h * 4);
    var rowBytes = Math.ceil(w * depth / 8);
    if (rowBytes % 2) rowBytes++;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var o = pos + y * rowBytes;
      if (depth === 24) rgba.set([b[o + x * 3 + 2], b[o + x * 3 + 1], b[o + x * 3], 255], (y * w + x) * 4);
      else if (depth === 32) rgba.set([b[o + x * 4 + 3], b[o + x * 4 + 2], b[o + x * 4 + 1], b[o + x * 4] || 255], (y * w + x) * 4);
      else if (depth === 8) { var c = palette[b[o + x]] || [b[o + x], b[o + x], b[o + x]]; rgba.set([c[0], c[1], c[2], 255], (y * w + x) * 4); }
      else if (depth === 1) { var bit = (b[o + (x >> 3)] >> (7 - (x & 7))) & 1; var v = bit ? 0 : 255; rgba.set([v, v, v, 255], (y * w + x) * 4); }
      else throw new Error('このSun Raster形式には対応していません。');
    }
    return { rgba: rgba, w: w, h: h };
  }

  function decodeSgi(b) {
    var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    var storage = b[2], bpc = b[3];
    var dim = dv.getUint16(4), w = dv.getUint16(6), h = dv.getUint16(8), channels = dim >= 3 ? dv.getUint16(10) : 1;
    checkDims(w, h);
    if (bpc !== 1) throw new Error('8ビットのSGI画像のみ対応しています。');
    var planes = [];
    if (storage === 0) {
      var pos = 512;
      for (var c = 0; c < channels; c++) { planes.push(b.subarray(pos, pos + w * h)); pos += w * h; }
    } else {
      var tableSize = h * channels;
      var starts = [], lengths = [];
      for (var i = 0; i < tableSize; i++) starts.push(dv.getUint32(512 + i * 4));
      for (var i2 = 0; i2 < tableSize; i2++) lengths.push(dv.getUint32(512 + tableSize * 4 + i2 * 4));
      for (var c2 = 0; c2 < channels; c2++) {
        var plane = new Uint8Array(w * h);
        for (var y = 0; y < h; y++) {
          var p = starts[y + c2 * h], end = p + lengths[y + c2 * h], x = 0;
          while (p < end && x < w) {
            var count = b[p++] & 0x7F;
            if (!count) break;
            if (b[p - 1] & 0x80) { for (var k = 0; k < count && x < w; k++) plane[y * w + x++] = b[p++]; }
            else { var val = b[p++]; for (var k2 = 0; k2 < count && x < w; k2++) plane[y * w + x++] = val; }
          }
        }
        planes.push(plane);
      }
    }
    var rgba = new Uint8ClampedArray(w * h * 4);
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
      var srcY = h - 1 - yy, idx = srcY * w + xx;
      if (channels === 1) rgba.set([planes[0][idx], planes[0][idx], planes[0][idx], 255], (yy * w + xx) * 4);
      else rgba.set([planes[0][idx], planes[1][idx], planes[2][idx], channels > 3 ? planes[3][idx] : 255], (yy * w + xx) * 4);
    }
    return { rgba: rgba, w: w, h: h };
  }

  async function convertIco(file) {
    try {
      var loaded = await loadImage(file);
      try {
        var w = loaded.img.naturalWidth, h = loaded.img.naturalHeight;
        if (!w || !h) throw new Error('ICO画像を開けませんでした。');
        var canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(loaded.img, 0, 0);
        return await canvasToFile(canvas, 'image/png', undefined, renamed(file, '.png'));
      } finally { URL.revokeObjectURL(loaded.url); }
    } catch (e) {
      /* ブラウザが開けない場合は、埋め込みPNGエントリを取り出す */
      var b = await fileBytes(file);
      var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
      var count = dv.getUint16(4, true), best = null;
      for (var i = 0; i < count; i++) {
        var o = 6 + i * 16, size = dv.getUint32(o + 8, true), off = dv.getUint32(o + 12, true);
        var isPng = b[off] === 137 && b[off + 1] === 80;
        if (isPng && (!best || size > best.size)) best = { size: size, off: off };
      }
      if (!best) throw new Error('ICO画像を開けませんでした。');
      return new File([b.subarray(best.off, best.off + best.size)], renamed(file, '.png'), { type: 'image/png' });
    }
  }

  var tiffLibPromise = null;
  function loadTiffLib() {
    if (window.UTIF) return Promise.resolve();
    if (!tiffLibPromise) {
      tiffLibPromise = loadScript('/app/vendor/pako.min.js')
        .catch(function () { return loadScript('https://foamia.web.app/app/vendor/pako.min.js'); })
        .then(function () { return loadScript('/app/vendor/UTIF.js').catch(function () { return loadScript('https://foamia.web.app/app/vendor/UTIF.js'); }); })
        .catch(function (e) { tiffLibPromise = null; throw new Error('TIFF変換ライブラリを読み込めませんでした。'); });
    }
    return tiffLibPromise;
  }
  async function convertTiff(file) {
    await loadTiffLib();
    var buffer = await file.arrayBuffer();
    var ifds = window.UTIF.decode(buffer);
    if (!ifds || !ifds.length) throw new Error('TIFF画像を開けませんでした。');
    /* 一番大きいページを使う */
    var ifd = ifds.reduce(function (a, c) { return (c.width * c.height > a.width * a.height) ? c : a; }, ifds[0]);
    window.UTIF.decodeImage(buffer, ifd);
    var rgba = window.UTIF.toRGBA8(ifd);
    return rgbaToFile(rgba, ifd.width, ifd.height, file);
  }

  var jxlPromise = null;
  async function convertJxl(file) {
    if (!jxlPromise) {
      jxlPromise = import('/app/vendor/jxl/decode.js')
        .catch(function () { return import('https://foamia.web.app/app/vendor/jxl/decode.js'); })
        .catch(function (e) { jxlPromise = null; throw new Error('JPEG XL変換ライブラリを読み込めませんでした。'); });
    }
    var mod = await jxlPromise;
    var result;
    try { result = await mod.default(await file.arrayBuffer()); }
    catch (e) { throw new Error('JPEG XL画像を変換できませんでした。'); }
    return rgbaToFile(result.data, result.width, result.height, file);
  }


  /* 変換が必要な形式なら PNG/JPEG の File を返し、それ以外は元の File をそのまま返す。 */
  async function convertIfNeeded(file) {
    var type = await sniff(file);
    if (type === 'image/svg+xml') return convertSvg(file);
    if (type === 'image/avif') return convertAvif(file);
    if (type === 'image/heic' || type === 'image/heif') return convertHeic(file);
    if (type === 'image/tiff') return convertTiff(file);
    if (type === 'image/jxl') return convertJxl(file);
    if (type === 'image/x-icon' || type === 'image/vnd.microsoft.icon') return convertIco(file);
    if (type === 'image/qoi') { var d1 = decodeQoi(await fileBytes(file)); return rgbaToFile(d1.rgba, d1.w, d1.h, file); }
    if (type === 'image/x-tga') { var d2 = decodeTga(await fileBytes(file)); return rgbaToFile(d2.rgba, d2.w, d2.h, file); }
    if (type === 'image/x-portable-pixmap') { var d3 = decodePnm(await fileBytes(file)); return rgbaToFile(d3.rgba, d3.w, d3.h, file); }
    if (type === 'image/vnd.adobe.photoshop') { var d4 = decodePsd(await fileBytes(file)); return rgbaToFile(d4.rgba, d4.w, d4.h, file); }
    if (type === 'image/x-dds') { var d5 = decodeDds(await fileBytes(file)); return rgbaToFile(d5.rgba, d5.w, d5.h, file); }
    if (type === 'image/x-pcx') { var d6 = decodePcx(await fileBytes(file)); return rgbaToFile(d6.rgba, d6.w, d6.h, file); }
    if (type === 'image/x-xbitmap') { var d7 = decodeXbm(await file.text()); return rgbaToFile(d7.rgba, d7.w, d7.h, file); }
    if (type === 'image/x-xpixmap') { var d8 = decodeXpm(await file.text()); return rgbaToFile(d8.rgba, d8.w, d8.h, file); }
    if (type === 'image/vnd.radiance') { var d9 = decodeHdr(await fileBytes(file)); return rgbaToFile(d9.rgba, d9.w, d9.h, file); }
    if (type === 'image/vnd.wap.wbmp') { var d10 = decodeWbmp(await fileBytes(file)); return rgbaToFile(d10.rgba, d10.w, d10.h, file); }
    if (type === 'image/x-sun-raster') { var d11 = decodeRas(await fileBytes(file)); return rgbaToFile(d11.rgba, d11.w, d11.h, file); }
    if (type === 'image/x-sgi') { var d12 = decodeSgi(await fileBytes(file)); return rgbaToFile(d12.rgba, d12.w, d12.h, file); }
    return file;
  }

  window.FoamiaImageConvert = {
    sniff: sniff,
    convertIfNeeded: convertIfNeeded,
    convertible: CONVERTIBLE.slice()
  };
})();
