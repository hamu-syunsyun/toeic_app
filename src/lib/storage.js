// IndexedDB による永続化。使えない環境では localStorage にフォールバックする。
const DB_NAME = 'toeic-app'
const STORE = 'state'
const KEY = 'root'
const LS_KEY = 'toeic-app-state'

const openDB = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no idb'))
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })

const idbGet = async () => {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly')
    const req = tx.objectStore(STORE).get(KEY)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

const idbSet = async (value) => {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(value, KEY)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export const loadState = async () => {
  try {
    const v = await idbGet()
    if (v) return v
  } catch {
    /* IndexedDB が使えないときは localStorage を見る */
  }
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const saveState = async (state) => {
  try {
    await idbSet(state)
  } catch {
    /* フォールバックのみ */
  }
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state))
  } catch {
    /* 容量オーバー時は諦める */
  }
}

export const clearState = async () => {
  try {
    const db = await openDB()
    await new Promise((resolve) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).delete(KEY)
      tx.oncomplete = resolve
      tx.onerror = resolve
    })
  } catch {
    /* noop */
  }
  try {
    localStorage.removeItem(LS_KEY)
  } catch {
    /* noop */
  }
}

export const exportJSON = (state) =>
  JSON.stringify({ app: 'toeic-app', exportedAt: new Date().toISOString(), state }, null, 2)

export const parseImported = (text) => {
  const data = JSON.parse(text)
  const state = data?.state ?? data
  if (!state || typeof state !== 'object') throw new Error('形式が違います')
  return state
}
