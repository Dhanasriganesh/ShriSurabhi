/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useCatalog } from './CatalogContext'
import { useToast } from './ToastContext'
import { KEYS } from '../services/db'
import { readJson, writeJson } from '../lib/storage'

const CartContext = createContext(null)

function loadCart() {
  const saved = readJson(KEYS.cart, [])
  if (!Array.isArray(saved)) return []
  return saved.filter((item) => item && item.productId && item.packKg && item.qty)
}

function usedKg(items, productId) {
  return items.reduce((sum, item) => (item.productId === productId ? sum + item.packKg * item.qty : sum), 0)
}

export function CartProvider({ children }) {
  const { products } = useCatalog()
  const toast = useToast()
  const [items, setItems] = useState(loadCart)
  const itemsRef = useRef(items)
  itemsRef.current = items

  useEffect(() => {
    writeJson(KEYS.cart, items)
  }, [items])

  const value = useMemo(() => {
    function productOf(id) {
      return products.find((product) => product.id === id)
    }

    function addItem(product, packKg, qty = 1) {
      const kg = Number(packKg)
      const count = Number(qty)
      if (!product || product.active === false) {
        toast('This product is not on the mill right now. / ಈ ಉತ್ಪನ್ನ ಈಗ ಗಿರಣಿಯಲ್ಲಿ ಇಲ್ಲ.')
        return false
      }
      const prev = itemsRef.current
      const nextUsed = usedKg(prev, product.id) + kg * count
      if (nextUsed > Number(product.stockKg)) {
        toast(`Only ${product.stockKg} kg of ${product.name} is left. / ${product.nameKn || product.name} ${product.stockKg} ಕೆಜಿ ಮಾತ್ರ ಉಳಿದಿದೆ.`)
        return false
      }
      const idx = prev.findIndex((item) => item.productId === product.id && item.packKg === kg)
      const next = idx >= 0
        ? prev.map((item, index) => (index === idx ? { ...item, qty: item.qty + count } : item))
        : [...prev, { productId: product.id, packKg: kg, qty: count }]
      itemsRef.current = next
      setItems(next)
      toast(`${product.name}, ${kg} kg added. / ${product.nameKn || product.name}, ${kg} ಕೆಜಿ ಸೇರಿಸಲಾಗಿದೆ.`)
      return true
    }

    function setQty(productId, packKg, qty) {
      const product = productOf(productId)
      const count = Math.max(1, Number(qty) || 1)
      const prev = itemsRef.current
      const others = usedKg(prev.filter((item) => !(item.productId === productId && item.packKg === packKg)), productId)
      if (product && others + packKg * count > Number(product.stockKg)) {
        toast(`Only ${product.stockKg} kg of ${product.name} is left. / ${product.nameKn || product.name} ${product.stockKg} ಕೆಜಿ ಮಾತ್ರ ಉಳಿದಿದೆ.`)
        return
      }
      const next = prev.map((item) => (
        item.productId === productId && item.packKg === packKg ? { ...item, qty: count } : item
      ))
      itemsRef.current = next
      setItems(next)
    }

    function removeItem(productId, packKg) {
      const next = itemsRef.current.filter((item) => !(item.productId === productId && item.packKg === packKg))
      itemsRef.current = next
      setItems(next)
    }

    function clear() {
      itemsRef.current = []
      setItems([])
    }

    const count = items.reduce((sum, item) => sum + item.qty, 0)

    return { items, addItem, setQty, removeItem, clear, count }
  }, [items, products, toast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
