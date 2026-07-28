// FridgeRecipeApp.jsx は Claude Artifacts 環境が用意する `window.storage`
// (get/set/delete/list) というAPIを使ってデータを保存しています。
// このファイルは、単体のWebアプリとして動かすために、同じAPIの形を
// IndexedDB(端末内のブラウザデータベース)を使って再現するシムです。
// コンポーネント側のコードは一切変更していません。

const DB_NAME = "fridge-app-storage";
const STORE_NAME = "kv";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbGet(key) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}

function idbSet(key, value) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const req = tx.objectStore(STORE_NAME).put(value, key);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      })
  );
}

function idbDelete(key) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const req = tx.objectStore(STORE_NAME).delete(key);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      })
  );
}

function idbKeys(prefix) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAllKeys();
        req.onsuccess = () => {
          let keys = req.result.map(String);
          if (prefix) keys = keys.filter((k) => k.startsWith(prefix));
          resolve(keys);
        };
        req.onerror = () => reject(req.error);
      })
  );
}

// 「shared」引数は元のAPIとの互換性のために受け取るが、
// このアプリはバックエンドを持たない個人用アプリなので無視する。
window.storage = {
  async get(key) {
    const value = await idbGet(key);
    if (value === undefined) return null;
    return { key, value, shared: false };
  },
  async set(key, value) {
    await idbSet(key, value);
    return { key, value, shared: false };
  },
  async delete(key) {
    await idbDelete(key);
    return { key, deleted: true, shared: false };
  },
  async list(prefix) {
    const keys = await idbKeys(prefix);
    return { keys, prefix, shared: false };
  },
};
