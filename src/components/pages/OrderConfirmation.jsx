import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusPill from '../ui/StatusPill'
import { useAuth } from '../../context/AuthContext'
import { fetchOrder } from '../../services/db'
import { formatDate, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const { profile, isAdmin } = useAuth()
  const [order, setOrder] = useState(null)
  const [missing, setMissing] = useState(false)
  useTitle('Order · Shri Surabhi Flours')

  useEffect(() => {
    let alive = true
    fetchOrder(orderId)
      .then((found) => {
        if (!alive) return
        if (!found || (found.userId !== profile?.uid && !isAdmin)) setMissing(true)
        else setOrder(found)
      })
      .catch(() => {
        if (alive) setMissing(true)
      })
    return () => {
      alive = false
    }
  }, [isAdmin, orderId, profile?.uid])

  if (missing) {
    return (
      <div className="wrap py-36">
        <h1 className="display text-5xl">We couldn't find that order.</h1>
        <Link to="/account" className="btn btn-line mt-6">Your account</Link>
      </div>
    )
  }

  if (!order) return <div className="wrap py-36 text-ink/60">Opening the order…</div>

  const pay = order.payment === 'upi' ? 'UPI once the mill confirms' : 'Cash on delivery'

  return (
    <div className="pb-20 pt-32">
      <div className="wrap max-w-3xl">
        <p className="eyebrow">Order placed</p>
        <h1 className="display mt-3 text-5xl md:text-6xl">The mill has {order.id}.</h1>
        <p className="mt-4 text-lg text-ink/70">
          We'll confirm it, then arrange delivery to {order.shipping?.city}. Payment: {pay}.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
          <StatusPill status={order.status} />
          <span>{formatDate(order.createdAt)}</span>
          <span>{inr(order.total)}</span>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {(order.items || []).map((item) => (
            <li key={`${item.productId}-${item.packKg}`} className="flex justify-between gap-4 py-4 text-sm">
              <span>{item.name}<br /><span className="text-ink/50">{item.qty} × {item.packKg} kg</span></span>
              <span>{inr(item.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-sm leading-relaxed text-ink/75">
          <p>{order.customer?.name} · {order.customer?.phone}</p>
          <p>{order.shipping?.address}</p>
          <p>{order.shipping?.city} {order.shipping?.pincode}</p>
          {order.shipping?.notes ? <p className="mt-2">Note: {order.shipping.notes}</p> : null}
        </div>
        <Link to="/account" className="btn btn-line mt-8">All orders</Link>
      </div>
    </div>
  )
}
