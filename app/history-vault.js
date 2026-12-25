/* Foamia local sensitive-data vault (9.1.9.189).
 * AES-GCM-256 with a non-extractable CryptoKey stored in IndexedDB.
 * v2 binds origin + storage area + key name via AAD (128-bit GCM tag)
 * and transparently migrates v1 / legacy plaintext records on read.
 * This protects saved data at rest; it does not replace XSS prevention.
 */
(function (root) {
  'use strict';
  if (root.FoamiaHistoryVault) return;

  var DB_NAME = 'foamia-local-vault-v1';
  var STORE_NAME = 'keys';
  var KEY_ID = 'aes-gcm-256-v1';
  var PREFIX_V1 = 'foamia-aesgcm:v1:';
  var PREFIX = 'foamia-aesgcm:v2:';
  var keyPromise = null;
  var encoder = new TextEncoder();
  var decoder = new TextDecoder();

  function getStorage(area) {
    if (area === 'session') return root.sessionStorage;
    return root.localStorage;
  }

  function currentOrigin() {
    try { return String(root.location && root.location.origin || ''); } catch (_) { return ''; }
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (!root.indexedDB) return reject(new Error('IndexedDB is unavailable'));
      var request;
      try { request = root.indexedDB.open(DB_NAME, 1); }
      catch (error) { reject(error); return; }
      request.onupgradeneeded = function () {
        var db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error || new Error('IndexedDB open failed')); };
      request.onblocked = function () { reject(new Error('IndexedDB upgrade is blocked')); };
    });
  }

  function isValidKey(key) {
    return !!key && key.type === 'secret' && key.extractable === false && key.algorithm &&
      key.algorithm.name === 'AES-GCM' && Number(key.algorithm.length) === 256 &&
      key.usages && typeof key.usages.indexOf === 'function' &&
      key.usages.indexOf('encrypt') >= 0 && key.usages.indexOf('decrypt') >= 0;
  }

  async function getKey() {
    if (!root.crypto || !root.crypto.subtle || typeof root.crypto.getRandomValues !== 'function') {
      throw new Error('Web Crypto is unavailable');
    }
    if (!keyPromise) {
      keyPromise = (async function () {
        var db = await openDb();
        var generated = await root.crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
        return await new Promise(function (resolve, reject) {
          var selected = null, tx;
          try {
            tx = db.transaction(STORE_NAME, 'readwrite');
            var store = tx.objectStore(STORE_NAME);
            var get = store.get(KEY_ID);
            get.onsuccess = function () {
              if (isValidKey(get.result)) selected = get.result;
              else { selected = generated; store.put(generated, KEY_ID); }
            };
            tx.oncomplete = function () { db.close(); if (selected) resolve(selected); else reject(new Error('Vault key unavailable')); };
            tx.onerror = function () { db.close(); reject(tx.error || new Error('Vault key transaction failed')); };
            tx.onabort = function () { db.close(); reject(tx.error || new Error('Vault key transaction aborted')); };
          } catch (error) { try { db.close(); } catch (_) {} reject(error); }
        });
      })().catch(function (error) { keyPromise = null; throw error; });
    }
    return keyPromise;
  }

  function toBase64(bytes) {
    var binary = '';
    for (var i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + 0x8000, bytes.length)));
    }
    return root.btoa(binary);
  }

  function fromBase64(text) {
    var binary = root.atob(String(text || ''));
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function aadForV1(key, area) {
    return encoder.encode('Foamia local vault\u0000v1\u0000' + (area === 'session' ? 'session' : 'local') + '\u0000' + String(key));
  }

  function aadFor(key, area) {
    return encoder.encode('Foamia local vault\u0000v2\u0000' + currentOrigin() + '\u0000' + (area === 'session' ? 'session' : 'local') + '\u0000' + String(key));
  }

  function parseLegacy(raw) {
    try { return JSON.parse(raw); } catch (_) { return raw; }
  }

  async function write(keyName, value, area) {
    var key = await getKey();
    var iv = root.crypto.getRandomValues(new Uint8Array(12));
    var plain = encoder.encode(JSON.stringify(value));
    var cipher = new Uint8Array(await root.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aadFor(keyName, area), tagLength: 128 }, key, plain));
    var combined = new Uint8Array(iv.length + cipher.length);
    combined.set(iv, 0); combined.set(cipher, iv.length);
    getStorage(area).setItem(String(keyName), PREFIX + toBase64(combined));
    return true;
  }

  async function read(keyName, area) {
    var storage = getStorage(area);
    var raw = storage.getItem(String(keyName));
    if (raw == null || raw === '') return { exists: false, value: null, encrypted: false, migrated: false };
    var text = String(raw);
    if (text.indexOf(PREFIX) === 0) {
      var packed = fromBase64(text.slice(PREFIX.length));
      if (packed.length < 29) throw new Error('Encrypted vault record is truncated');
      var key = await getKey();
      var plain = await root.crypto.subtle.decrypt({
        name: 'AES-GCM', iv: packed.slice(0, 12), additionalData: aadFor(keyName, area), tagLength: 128
      }, key, packed.slice(12));
      return { exists: true, value: JSON.parse(decoder.decode(plain)), encrypted: true, migrated: false, version: 2 };
    }
    if (text.indexOf(PREFIX_V1) === 0) {
      var packed1 = fromBase64(text.slice(PREFIX_V1.length));
      if (packed1.length < 29) throw new Error('Encrypted vault record is truncated');
      var key1 = await getKey();
      var plain1 = await root.crypto.subtle.decrypt({
        name: 'AES-GCM', iv: packed1.slice(0, 12), additionalData: aadForV1(keyName, area), tagLength: 128
      }, key1, packed1.slice(12));
      var val1 = JSON.parse(decoder.decode(plain1));
      var migrated1 = false;
      try { await write(keyName, val1, area); migrated1 = true; } catch (_) {}
      return { exists: true, value: val1, encrypted: true, migrated: migrated1, version: migrated1 ? 2 : 1 };
    }
    var legacyValue = parseLegacy(raw);
    var migrated = false;
    try { await write(keyName, legacyValue, area); migrated = true; } catch (_) {}
    return { exists: true, value: legacyValue, encrypted: migrated, migrated: migrated, version: migrated ? 2 : 0 };
  }

  function remove(keyName, area) {
    getStorage(area).removeItem(String(keyName));
    return true;
  }

  async function clearKey() {
    keyPromise = null;
    if (!root.indexedDB) return false;
    try {
      var db = await openDb();
      await new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(KEY_ID);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error); };
        tx.onabort = function () { db.close(); reject(tx.error); };
      });
      return true;
    } catch (_) { return false; }
  }

  var PROTECTED_KEYS = Object.freeze([
    'f-drafts', 'f-memos-3', 'f-outbox', 'f-failed-outbox',
    'f-schedules', 'f-snippets', 'f-bookmarks', 'foamia-bridge-session'
  ]);
  var PORTABLE_PREFIX = 'foamia-pbdf-v2:';
  var PBKDF2_ITERATIONS = 600000;

  async function encryptString(plainText, context) {
    var key = await getKey();
    var iv = root.crypto.getRandomValues(new Uint8Array(12));
    var aad = encoder.encode('Foamia string vault\u0000v2\u0000' + currentOrigin() + '\u0000' + String(context || ''));
    var cipher = new Uint8Array(await root.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aad, tagLength: 128 }, key, encoder.encode(String(plainText == null ? '' : plainText))));
    var combined = new Uint8Array(iv.length + cipher.length);
    combined.set(iv, 0); combined.set(cipher, iv.length);
    return PREFIX + toBase64(combined);
  }

  async function decryptString(sealed, context) {
    var text = String(sealed || '');
    if (text.indexOf(PREFIX) !== 0) throw new Error('Invalid encrypted string prefix');
    var packed = fromBase64(text.slice(PREFIX.length));
    if (packed.length < 28) throw new Error('Encrypted string is truncated');
    var key = await getKey();
    var aad = encoder.encode('Foamia string vault\u0000v2\u0000' + currentOrigin() + '\u0000' + String(context || ''));
    var plain = await root.crypto.subtle.decrypt({ name: 'AES-GCM', iv: packed.slice(0, 12), additionalData: aad, tagLength: 128 }, key, packed.slice(12));
    return decoder.decode(plain);
  }

  async function derivePortableKey(passphrase, salt, context) {
    var pw = String(passphrase || '');
    if (pw.length < 8) throw new Error('Passphrase must be at least 8 characters');
    var baseKey = await root.crypto.subtle.importKey('raw', encoder.encode(pw), 'PBKDF2', false, ['deriveBits']);
    var bits = await root.crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: PBKDF2_ITERATIONS }, baseKey, 256);
    var hkdfKey = await root.crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    return root.crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: salt, info: encoder.encode('foamia-portable-export:v2\u0000' + String(context || '')) },
      hkdfKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function exportEncrypted(passphrase, data, context) {
    var salt = root.crypto.getRandomValues(new Uint8Array(16));
    var iv = root.crypto.getRandomValues(new Uint8Array(12));
    var key = await derivePortableKey(passphrase, salt, context);
    var aad = encoder.encode('Foamia portable export\u0000v2\u0000' + String(context || ''));
    var cipher = new Uint8Array(await root.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aad, tagLength: 128 }, key, encoder.encode(JSON.stringify(data))));
    var packed = new Uint8Array(salt.length + iv.length + cipher.length);
    packed.set(salt, 0); packed.set(iv, salt.length); packed.set(cipher, salt.length + iv.length);
    return PORTABLE_PREFIX + toBase64(packed);
  }

  async function importEncrypted(passphrase, envelope, context) {
    var text = String(envelope || '');
    if (text.indexOf(PORTABLE_PREFIX) !== 0) throw new Error('Invalid portable encrypted envelope');
    var packed = fromBase64(text.slice(PORTABLE_PREFIX.length));
    if (packed.length < 44) throw new Error('Portable encrypted envelope is truncated');
    var salt = packed.slice(0, 16);
    var iv = packed.slice(16, 28);
    var ct = packed.slice(28);
    var key = await derivePortableKey(passphrase, salt, context);
    var aad = encoder.encode('Foamia portable export\u0000v2\u0000' + String(context || ''));
    var plain = await root.crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, additionalData: aad, tagLength: 128 }, key, ct);
    return JSON.parse(decoder.decode(plain));
  }

  async function sealSensitive(keys) {
    var list = Array.isArray(keys) && keys.length ? keys : PROTECTED_KEYS;
    var count = 0;
    for (var i = 0; i < list.length; i++) {
      var k = String(list[i]);
      var raw = null;
      try { raw = root.localStorage.getItem(k); } catch (_) { continue; }
      if (raw == null || raw === '' || String(raw).indexOf(PREFIX) === 0) continue;
      try {
        var res = await read(k, 'local');
        if (res && res.migrated) count++;
      } catch (_) {}
    }
    return count;
  }

  root.FoamiaHistoryVault = Object.freeze({
    read: read, write: write, remove: remove, clearKey: clearKey,
    encryptString: encryptString, decryptString: decryptString,
    exportEncrypted: exportEncrypted, importEncrypted: importEncrypted,
    sealSensitive: sealSensitive,
    PROTECTED_KEYS: PROTECTED_KEYS,
    prefix: PREFIX, prefixV1: PREFIX_V1, portablePrefix: PORTABLE_PREFIX
  });
})(window);
