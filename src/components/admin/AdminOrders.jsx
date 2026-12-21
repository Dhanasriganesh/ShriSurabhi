import { useState } from 'react'
import StatusPill from '../ui/StatusPill'
import AdminHead from './AdminHead'
import { useCatalog } from '../../context/CatalogContext'
import { useToast } from '../../context/ToastContext'
import { ORDER_STATUSES } from '../../data/orders'
import { useOrderList } from '../../services/hooks'
import { updateOrder } from '../../services/db'
import { formatDate, friendlyError, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function AdminOrders() {
  const { orders, loading } = useOrderList(true)
  const { deductStock } = useCatalog()
  const toast = useToast()
  const [open, setOpen] = useState(null)
  const [busy, setBusy] = useState('')
  useTitle('Orders · Admin')
  const selected = orders.find((order) => order.id === open)

  async function onStatus(order, status) {
    setBusy(order.id)
    try {
      const patch = { status }
      if (status === 'packed' && !order.stockDeducted) {
        await deductStock(order.items || [])
        patch.stockDeducted = true
      }
      await updateOrder(order.id, patch)
      toast('Order updated. / ಆರ್ಡರ್ ನವೀಕರಿಸಲಾಗಿದೆ.')
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy('')
    }
  }

  return (
    <div>
      <AdminHead
        title="Orders"
        titleKn="ಆರ್ಡರ್‌ಗಳು"
        lede="Mark an order packed to take that weight off the shelf."
        ledeKn="ಆರ್ಡರ್ ಪ್ಯಾಕ್ ಎಂದು ಗುರುತಿಸಿದರೆ ಆ ತೂಕ ಕಪಾಟಿನಿಂದ ಕಡಿಮೆಯಾಗುತ್ತದೆ."
      />
      {loading ? <p className="mb-3 text-sm text-ink/50">Opening the book… <span className="kn block">ಪುಸ್ತಕ ತೆರೆಯಲಾಗುತ್ತಿದೆ…</span></p> : null}

      <div className="grid gap-2 md:hidden">
        {orders.map((order) => (
          <article key={order.id} className="panel p-3">
            <button type="button" className="flex w-full items-start justify-between gap-3 text-left" onClick={() => setOpen(order.id)}>
              <span className="min-w-0">
                <span className="block truncate text-sm">{order.id}</span>
                <span className="block truncate text-xs text-ink/50">{order.customer?.name} · {order.shipping?.city}</span>
                <span className="mt-1 block text-xs text-ink/45">{formatDate(order.createdAt)}</span>
              </span>
              <span className="shrink-0 text-sm">{inr(order.total)}</span>
            </button>
            <select
              className="field mt-2"
              value={order.status}
              disabled={busy === order.id}
              onChange={(event) => onStatus(order, event.target.value)}
              aria-label={`Status for ${order.id}`}
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status.id} value={status.id}>{status.label} · {status.labelKn}</option>
              ))}
            </select>
          </article>
        ))}
      </div>

      <div className="panel hidden overflow-x-auto p-2 md:block">
        <table className="sheet">
          <thead>
            <tr>
              <th>Order · ಆರ್ಡರ್</th>
              <th>Customer · ಗ್ರಾಹಕ</th>
              <th>Total · ಒಟ್ಟು</th>
              <th>Status · ಸ್ಥಿತಿ</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <button type="button" className="text-left" onClick={() => setOpen(order.id)}>
                    <span className="block">{order.id}</span>
                    <span className="text-xs text-ink/50">{formatDate(order.createdAt)}</span>
                  </button>
                </td>
                <td>
                  {order.customer?.name}
                  <span className="block text-xs text-ink/50">{order.shipping?.city}</span>
                </td>
                <td>{inr(order.total)}</td>
                <td>
                  <select
                    className="field !w-auto !py-1.5"
                    value={order.status}
                    disabled={busy === order.id}
                    onChange={(event) => onStatus(order, event.target.value)}
                    aria-label={`Status for ${order.id}`}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status.id} value={status.id}>{status.label} · {status.labelKn}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {orders.length === 0 && !loading ? <p className="panel mt-2 px-3 py-4 text-sm text-ink/50">No orders yet. <span className="kn block">ಇನ್ನೂ ಆರ್ಡರ್ ಇಲ್ಲ.</span></p> : null}

      {selected ? (
        <aside className="panel mt-3 p-3 md:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl">{selected.id}</h2>
              <StatusPill status={selected.status} />
            </div>
            <button type="button" className="text-sm underline underline-offset-4" onClick={() => setOpen(null)}>Close · ಮುಚ್ಚಿ</button>
          </div>
          <p className="mt-3 text-sm">{selected.customer?.name} · {selected.customer?.phone}</p>
          <p className="text-xs text-ink/60">{selected.customer?.email}</p>
          <p className="mt-1 text-sm text-ink/70">{selected.shipping?.address}, {selected.shipping?.city} {selected.shipping?.pincode}</p>
          {selected.shipping?.notes ? <p className="mt-2 text-sm">Note: {selected.shipping.notes} <span className="kn">ಟಿಪ್ಪಣಿ</span></p> : null}
          <p className="mt-2 text-sm">
            Payment: {selected.payment === 'upi' ? 'UPI when confirmed' : 'Cash on delivery'}
            <span className="kn block text-xs">{selected.payment === 'upi' ? 'ದೃಢಪಡಿಸಿದ ನಂತರ ಯುಪಿಐ' : 'ವಿತರಣೆಯ ವೇಳೆ ನಗದು'}</span>
          </p>
          <ul className="mt-3 divide-y divide-line">
            {(selected.items || []).map((item) => (
              <li key={`${item.productId}-${item.packKg}`} className="flex justify-between gap-3 py-2 text-sm">
                <span>{item.name} · {item.qty} × {item.packKg} kg</span>
                <span>{inr(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  )
}
