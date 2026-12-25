import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusPill from '../ui/StatusPill'
import Bi from '../ui/Bi'
import { useAuth } from '../../context/AuthContext'
import { fetchOrder } from '../../services/db'
import { formatDate, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const { profile, isAdmin } = useAuth()
  const [order, setOrder] = useState(null)
  const [missing, setMissing] = useState(false)
  useTitle('Order · Shri Surabhi Products')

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
      <div className="wrap py-24 md:py-36">
        <h1 className="display text-4xl md:text-5xl">We couldn't find that order.</h1>
        <p className="kn mt-3 text-2xl md:text-3xl">ಆ ಆರ್ಡರ್ ಸಿಗಲಿಲ್ಲ.</p>
        <Link to="/account" className="btn btn-line mt-6"><Bi en="Your account" kn="ನಿಮ್ಮ ಖಾತೆ" /></Link>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="wrap py-24 text-ink/60 md:py-36">
        Opening the order…
        <span className="kn mt-1 block">ಆರ್ಡರ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ…</span>
      </div>
    )
  }

  const pay = order.payment === 'upi' ? 'UPI once the mill confirms' : 'Cash on delivery'
  const payKn = order.payment === 'upi' ? 'ಗಿರಣಿ ದೃಢಪಡಿಸಿದ ನಂತರ ಯುಪಿಐ' : 'ವಿತರಣೆಯ ವೇಳೆ ನಗದು'

  return (
    <div className="pb-8 pt-[calc(3.9rem+env(safe-area-inset-top))] md:pb-20 md:pt-40">
      <div className="wrap max-w-3xl">
        <p className="eyebrow">Order placed</p>
        <p className="kn mt-0.5 text-xs md:text-sm">ಆರ್ಡರ್ ಆಗಿದೆ</p>
        <h1 className="display mt-2 text-[1.85rem] md:mt-3 md:text-6xl">The mill has {order.id}.</h1>
        <p className="kn mt-1 text-base md:mt-3 md:text-3xl">ಗಿರಣಿಯಲ್ಲಿ {order.id} ಇದೆ.</p>
        <p className="mt-4 hidden text-lg text-ink/70 md:block">
          We'll confirm it, then arrange delivery to {order.shipping?.city}. Payment: {pay}.
        </p>
        <p className="kn mt-2 hidden text-ink/70 md:block">
          ನಾವು ದೃಢಪಡಿಸಿ, ನಂತರ {order.shipping?.city} ಗೆ ವಿತರಣೆ ವ್ಯವಸ್ಥೆ ಮಾಡುತ್ತೇವೆ. ಪಾವತಿ: {payKn}.
        </p>
        <p className="mt-3 text-sm text-ink/70 md:hidden">{pay}</p>
        <p className="kn text-sm text-ink/70 md:hidden">{payKn}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
          <StatusPill status={order.status} />
          <span>{formatDate(order.createdAt)}</span>
          <span>{inr(order.total)}</span>
        </div>
        <ul className="panel mt-8 divide-y divide-line px-4">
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
          {order.shipping?.notes ? <p className="mt-2">Note: {order.shipping.notes} <span className="kn">ಟಿಪ್ಪಣಿ</span></p> : null}
        </div>
        <Link to="/account" className="btn btn-line mt-8"><Bi en="All orders" kn="ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳು" /></Link>
      </div>
    </div>
  )
}
