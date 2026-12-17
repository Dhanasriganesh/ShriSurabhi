import { useState } from 'react'
import StatusPill from '../ui/StatusPill'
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
      toast('Order updated.')
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy('')
    }
  }

  return (
    <div>
      <h1 className="display text-5xl">Orders</h1>
      <p className="mt-2 text-ink/60">Mark an order packed to take that weight off the shelf.</p>
      {loading ? <p className="mt-6 text-ink/50">Opening the book…</p> : null}
      <div className="mt-6 overflow-x-auto">
        <table className="sheet">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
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
                    className="field !w-auto !py-2"
                    value={order.status}
                    disabled={busy === order.id}
                    onChange={(event) => onStatus(order, event.target.value)}
                    aria-label={`Status for ${order.id}`}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status.id} value={status.id}>{status.label}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && !loading ? <p className="py-6 text-sm text-ink/50">No orders yet.</p> : null}
      </div>
      {selected ? (
        <aside className="mt-6 border border-line bg-foam p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl">{selected.id}</h2>
              <StatusPill status={selected.status} />
            </div>
            <button type="button" className="text-sm underline underline-offset-4" onClick={() => setOpen(null)}>Close</button>
          </div>
          <p className="mt-4 text-sm">{selected.customer?.name} · {selected.customer?.phone} · {selected.customer?.email}</p>
          <p className="text-sm text-ink/70">{selected.shipping?.address}, {selected.shipping?.city} {selected.shipping?.pincode}</p>
          {selected.shipping?.notes ? <p className="mt-2 text-sm">Note: {selected.shipping.notes}</p> : null}
          <p className="mt-2 text-sm">Payment: {selected.payment === 'upi' ? 'UPI when confirmed' : 'Cash on delivery'}</p>
          <ul className="mt-4 divide-y divide-line">
            {(selected.items || []).map((item) => (
              <li key={`${item.productId}-${item.packKg}`} className="flex justify-between py-2 text-sm">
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
