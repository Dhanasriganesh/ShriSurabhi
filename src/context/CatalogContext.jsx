/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { firebaseReady } from '../firebase/config'
import { byShelf, cloneCatalogue, enrichCatalogue } from '../data/catalogue'
import { writeJson } from '../lib/storage'
import {
  KEYS,
  loadStoredProducts,
  publishProducts,
  removeProductDoc,
  upsertProduct,
  watchProducts,
} from '../services/db'

const CatalogContext = createContext(null)

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState(() => (firebaseReady ? [] : enrichCatalogue(loadStoredProducts())))
  const [loading, setLoading] = useState(firebaseReady)
  const [preview, setPreview] = useState(false)
  const [dbError, setDbError] = useState('')
  const productsRef = useRef(products)
  const previewRef = useRef(false)
  productsRef.current = products
  previewRef.current = preview

  useEffect(() => {
    if (!firebaseReady) return undefined
    return watchProducts((list, meta) => {
      if (meta?.preview) setProducts(cloneCatalogue())
      else setProducts(enrichCatalogue(list))
      setPreview(Boolean(meta?.preview))
      setDbError(meta?.error ? 'Firestore is not readable yet. Publish the security rules to go live.' : '')
      setLoading(false)
    })
  }, [])

  async function persistLocal(next) {
    setProducts(next)
    productsRef.current = next
    writeJson(KEYS.products, next)
  }

  async function saveProduct(product) {
    const current = productsRef.current
    const next = current.some((item) => item.id === product.id)
      ? current.map((item) => (item.id === product.id ? product : item))
      : [product, ...current]
    next.sort(byShelf)
    if (!firebaseReady) {
      await persistLocal(next)
      return
    }
    if (previewRef.current) await publishProducts(next)
    else await upsertProduct(product)
    setProducts(next)
    productsRef.current = next
  }

  async function deleteProduct(id) {
    const next = productsRef.current.filter((item) => item.id !== id)
    if (!firebaseReady) {
      await persistLocal(next)
      return
    }
    if (previewRef.current) {
      if (next.length) await publishProducts(next)
    } else {
      await removeProductDoc(id)
    }
    setProducts(next)
    productsRef.current = next
  }

  async function publishCatalogue() {
    const list = productsRef.current.length ? productsRef.current : cloneCatalogue()
    if (!firebaseReady) {
      await persistLocal(list)
      return
    }
    await publishProducts(list)
  }

  async function deductStock(lines) {
    const used = {}
    lines.forEach((item) => {
      used[item.productId] = (used[item.productId] || 0) + Number(item.packKg) * Number(item.qty)
    })
    const next = productsRef.current.map((product) => (
      used[product.id] == null
        ? product
        : { ...product, stockKg: Math.max(0, Number(product.stockKg) - used[product.id]), updatedAt: Date.now() }
    ))
    if (!firebaseReady) {
      await persistLocal(next)
      return
    }
    const changed = next.filter((product) => used[product.id] != null)
    if (previewRef.current) await publishProducts(next)
    else await Promise.all(changed.map((product) => upsertProduct(product)))
    setProducts(next)
    productsRef.current = next
  }

  const value = {
    products,
    loading,
    preview,
    dbError,
    firebaseReady,
    saveProduct,
    deleteProduct,
    publishCatalogue,
    deductStock,
  }

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider')
  return ctx
}
