/* Foamia local sensitive-data vault.
 * AES-GCM-256 with a non-extractable CryptoKey stored by IndexedDB.
 * This protects saved data at rest; it does not replace XSS prevention.
 */
(function (root) {
  'use strict';
  if (root.FoamiaHistoryVault) return;

  var DB_NAME = 'foamia-local-vault-v1';
  var STORE_NAME = 'keys';
  var KEY_ID = 'aes-gcm-256-v1';
  var PREFIX = 'foamia-aesgcm:v1:';
  var keyPromise = null;
  var encoder = new TextEncoder();
  var decoder = new TextDecoder();

  function getStorage(area) {
    if (area === 'session') return root.sessionStorage;
    return root.localStorage;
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

  function aadFor(key, area) {
    return encoder.encode('Foamia local vault\u0000v1\u0000' + (area === 'session' ? 'session' : 'local') + '\u0000' + String(key));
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
    if (String(raw).indexOf(PREFIX) !== 0) {
      var legacyValue = parseLegacy(raw);
      var migrated = false;
      try { await write(keyName, legacyValue, area); migrated = true; } catch (_) {}
      return { exists: true, value: legacyValue, encrypted: migrated, migrated: migrated };
    }
    var packed = fromBase64(String(raw).slice(PREFIX.length));
    if (packed.length < 29) throw new Error('Encrypted vault record is truncated');
    var key = await getKey();
    var plain = await root.crypto.subtle.decrypt({
      name: 'AES-GCM', iv: packed.slice(0, 12), additionalData: aadFor(keyName, area), tagLength: 128
    }, key, packed.slice(12));
    return { exists: true, value: JSON.parse(decoder.decode(plain)), encrypted: true, migrated: false };
  }

  function remove(keyName, area) {
    getStorage(area).removeItem(String(keyName));
    return true;
  }

  root.FoamiaHistoryVault = Object.freeze({ read: read, write: write, remove: remove, prefix: PREFIX });
})(window);
