/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { firebaseReady } from '../firebase/config'
import { byShelf, cloneCatalogue, enrichCatalogue } from '../data/catalogue'
import { onLocal } from '../lib/storage'
import {
  loadStoredProducts,
  markCataloguePublished,
  publishProducts,
  removeProductDoc,
  saveStoredProducts,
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
    if (!firebaseReady) {
      const sync = () => {
        const stored = loadStoredProducts()
        setProducts(enrichCatalogue(stored))
      }
      const off = onLocal('products', sync)
      window.addEventListener('storage', sync)
      return () => {
        off()
        window.removeEventListener('storage', sync)
      }
    }
    return watchProducts((list, meta) => {
      if (meta?.error) {
        setDbError('Firestore is not readable yet. Publish the security rules to go live.')
        setLoading(false)
        return
      }
      if (meta?.preview) setProducts(cloneCatalogue())
      else setProducts(enrichCatalogue(list || []))
      setPreview(Boolean(meta?.preview))
      setDbError('')
      setLoading(false)
    })
  }, [])

  async function persistLocal(next) {
    setProducts(next)
    productsRef.current = next
    saveStoredProducts(next)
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
    await markCataloguePublished()
    setPreview(false)
    previewRef.current = false
    setProducts(next)
    productsRef.current = next
    saveStoredProducts(next)
  }

  async function deleteProduct(id) {
    const next = productsRef.current.filter((item) => item.id !== id)
    if (!firebaseReady) {
      await persistLocal(next)
      return
    }
    if (previewRef.current) await publishProducts(next)
    await removeProductDoc(id)
    await markCataloguePublished()
    setPreview(false)
    previewRef.current = false
    setProducts(next)
    productsRef.current = next
    saveStoredProducts(next)
  }

  async function publishCatalogue() {
    const list = productsRef.current.length ? productsRef.current : cloneCatalogue()
    if (!firebaseReady) {
      await persistLocal(list)
      return
    }
    await publishProducts(list)
    await markCataloguePublished()
    setPreview(false)
    previewRef.current = false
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
    await markCataloguePublished()
    setPreview(false)
    previewRef.current = false
    setProducts(next)
    productsRef.current = next
    saveStoredProducts(next)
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
