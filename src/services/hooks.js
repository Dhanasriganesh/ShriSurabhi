import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { watchCustomers, watchMessages, watchOrders } from './db'

export function useOrderList(admin = false) {
  const { profile, isAdmin } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const uid = profile?.uid
  const asAdmin = admin && isAdmin

  useEffect(() => {
    if (!uid) {
      setOrders([])
      setLoading(false)
      return undefined
    }
    setLoading(true)
    return watchOrders(uid, asAdmin, (list) => {
      setOrders(list)
      setLoading(false)
    })
  }, [uid, asAdmin])

  return { orders, loading }
}

export function useMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => watchMessages((list) => {
    setMessages(list)
    setLoading(false)
  }), [])

  return { messages, loading }
}

export function useCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => watchCustomers((list) => {
    setCustomers(list)
    setLoading(false)
  }), [])

  return { customers, loading }
}
