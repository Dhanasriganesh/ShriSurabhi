import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db, firebaseReady } from '../firebase/config'
import { asProduct } from '../data/catalogue'
import { DEFAULT_SETTINGS } from '../data/brand'
import { emitLocal, onLocal, readJson, writeJson } from '../lib/storage'

export const KEYS = {
  products: 'ssf-products',
  orders: 'ssf-orders',
  users: 'ssf-users',
  session: 'ssf-session',
  messages: 'ssf-messages',
  cart: 'ssf-cart',
  settings: 'ssf-settings',
}

function clean(value) {
  if (Array.isArray(value)) return value.map(clean)
  if (value && typeof value === 'object') {
    const next = {}
    Object.entries(value).forEach(([key, item]) => {
      if (item !== undefined) next[key] = clean(item)
    })
    return next
  }
  return value
}

export function loadStoredProducts() {
  const saved = readJson(KEYS.products, null)
  return Array.isArray(saved) ? saved : null
}

export function saveStoredProducts(list) {
  writeJson(KEYS.products, list)
  emitLocal('products')
}

export async function markCataloguePublished() {
  if (!firebaseReady) return
  await setDoc(doc(db, 'settings', 'catalogue'), { published: true, updatedAt: Date.now() }, { merge: true })
}

export async function catalogueIsPublished() {
  if (!firebaseReady) return false
  const snap = await getDoc(doc(db, 'settings', 'catalogue'))
  return Boolean(snap.exists() && snap.data()?.published)
}

export function watchProducts(onData) {
  if (!firebaseReady) return () => {}
  return onSnapshot(
    collection(db, 'products'),
    async (snap) => {
      if (!snap.empty) {
        onData(snap.docs.map((item) => asProduct(item.data(), item.id)).sort((a, b) => (a.sort || 99) - (b.sort || 99)), { preview: false })
        return
      }
      try {
        const published = await catalogueIsPublished()
        onData([], { preview: !published })
      } catch (error) {
        onData(null, { error })
      }
    },
    (error) => onData(null, { error }),
  )
}

export async function upsertProduct(product) {
  if (!firebaseReady) return
  await setDoc(doc(db, 'products', product.id), clean(product))
}

export async function publishProducts(list) {
  if (!firebaseReady) return
  await Promise.all(list.map((product) => setDoc(doc(db, 'products', product.id), clean(product))))
}

export async function removeProductDoc(id) {
  if (!firebaseReady) return
  await deleteDoc(doc(db, 'products', id))
}

function sortNewest(list) {
  return list.slice().sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
}

export function watchOrders(uid, isAdmin, onData) {
  if (!firebaseReady) {
    const emit = () => {
      const all = readJson(KEYS.orders, [])
      const list = isAdmin ? all : all.filter((order) => order.userId === uid)
      onData(sortNewest(list))
    }
    emit()
    return onLocal('orders', emit)
  }
  const ref = isAdmin
    ? collection(db, 'orders')
    : query(collection(db, 'orders'), where('userId', '==', uid))
  return onSnapshot(
    ref,
    (snap) => {
      const list = snap.docs.map((item) => ({ id: item.id, ...item.data() }))
      onData(sortNewest(isAdmin ? list : list.filter((order) => order.userId === uid)))
    },
    () => onData([]),
  )
}

export async function createOrder(order) {
  if (!firebaseReady) {
    const all = readJson(KEYS.orders, [])
    all.unshift(order)
    writeJson(KEYS.orders, all)
    emitLocal('orders')
    return order
  }
  await setDoc(doc(db, 'orders', order.id), clean(order))
  return order
}

export async function updateOrder(id, patch) {
  if (!firebaseReady) {
    const all = readJson(KEYS.orders, [])
    writeJson(
      KEYS.orders,
      all.map((order) => (order.id === id ? { ...order, ...patch } : order)),
    )
    emitLocal('orders')
    return
  }
  await updateDoc(doc(db, 'orders', id), clean(patch))
}

export async function fetchOrder(id) {
  if (!firebaseReady) return readJson(KEYS.orders, []).find((order) => order.id === id) || null
  const snap = await getDoc(doc(db, 'orders', id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export function watchMessages(onData) {
  if (!firebaseReady) {
    const emit = () => onData(sortNewest(readJson(KEYS.messages, [])))
    emit()
    return onLocal('messages', emit)
  }
  return onSnapshot(
    collection(db, 'messages'),
    (snap) => onData(sortNewest(snap.docs.map((item) => ({ id: item.id, ...item.data() })))),
    () => onData([]),
  )
}

export async function createMessage(message) {
  if (!firebaseReady) {
    const all = readJson(KEYS.messages, [])
    all.unshift(message)
    writeJson(KEYS.messages, all)
    emitLocal('messages')
    return message
  }
  await setDoc(doc(db, 'messages', message.id), clean(message))
  return message
}

export async function markMessage(id, read) {
  if (!firebaseReady) {
    const all = readJson(KEYS.messages, [])
    writeJson(
      KEYS.messages,
      all.map((message) => (message.id === id ? { ...message, read } : message)),
    )
    emitLocal('messages')
    return
  }
  await updateDoc(doc(db, 'messages', id), { read })
}

export function watchCustomers(onData) {
  if (!firebaseReady) {
    const emit = () => onData(readJson(KEYS.users, []).map(publicUser))
    emit()
    return onLocal('users', emit)
  }
  return onSnapshot(
    collection(db, 'users'),
    (snap) => onData(snap.docs.map((item) => ({ uid: item.id, ...item.data() }))),
    () => onData([]),
  )
}

export function publicUser(user) {
  if (!user) return null
  return {
    uid: user.uid,
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    role: user.role || 'customer',
    createdAt: user.createdAt || null,
  }
}

export function readUsers() {
  return readJson(KEYS.users, [])
}

export function writeUsers(users) {
  writeJson(KEYS.users, users)
  emitLocal('users')
}

export async function setUserRole(uid, role) {
  if (!firebaseReady) {
    writeUsers(readUsers().map((user) => (user.uid === uid ? { ...user, role } : user)))
    return
  }
  await updateDoc(doc(db, 'users', uid), { role })
}

export function watchSettings(onData) {
  if (!firebaseReady) {
    const emit = () => onData({ ...DEFAULT_SETTINGS, ...readJson(KEYS.settings, {}) })
    emit()
    return onLocal('settings', emit)
  }
  return onSnapshot(
    doc(db, 'settings', 'store'),
    (snap) => onData({ ...DEFAULT_SETTINGS, ...(snap.exists() ? snap.data() : {}) }),
    () => onData({ ...DEFAULT_SETTINGS }),
  )
}

export async function saveSettings(settings) {
  const next = {
    phone: String(settings.phone || '').trim(),
    email: String(settings.email || '').trim(),
    address: String(settings.address || '').trim(),
    hours: String(settings.hours || '').trim(),
    hoursKn: String(settings.hoursKn || '').trim(),
    note: String(settings.note || '').trim(),
    noteKn: String(settings.noteKn || '').trim(),
  }
  if (!firebaseReady) {
    writeJson(KEYS.settings, next)
    emitLocal('settings')
    return next
  }
  await setDoc(doc(db, 'settings', 'store'), next, { merge: true })
  return next
}
