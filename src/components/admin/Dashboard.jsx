import { Link } from 'react-router-dom'
import StatusPill from '../ui/StatusPill'
import { useCatalog } from '../../context/CatalogContext'
import { useCustomers, useMessages, useOrderList } from '../../services/hooks'
import { formatDate, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

function Stat({ label, value, to }) {
  const body = (
    <div className="border border-line bg-foam p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-brass-deep">{label}</p>
      <p className="display mt-3 text-4xl">{value}</p>
    </div>
  )
  return to ? <Link to={to}>{body}</Link> : body
}

export default function Dashboard() {
  const { products } = useCatalog()
  const { orders } = useOrderList(true)
  const { messages } = useMessages()
  const { customers } = useCustomers()
  useTitle('Admin · Shri Surabhi Flours')

  const open = orders.filter((order) => order.status !== 'cancelled' && order.status !== 'delivered')
  const revenue = orders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0)
  const low = products.filter((product) => product.active !== false && Number(product.stockKg) < 25)
  const unread = messages.filter((message) => !message.read).length

  return (
    <div>
      <h1 className="display text-5xl">Overview</h1>
      <p className="mt-2 text-ink/60">The mill, the shelf, and the orders in one place.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Open orders" value={open.length} to="/admin/orders" />
        <Stat label="Flour sold" value={inr(revenue)} to="/admin/orders" />
        <Stat label="Customers" value={customers.length} to="/admin/customers" />
        <Stat label="Unread notes" value={unread} to="/admin/messages" />
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-3xl">Recent orders</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {orders.slice(0, 5).map((order) => (
              <li key={order.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>
                  <span className="block">{order.id}</span>
                  <span className="text-ink/50">{order.customer?.name} · {formatDate(order.createdAt)}</span>
                </span>
                <span className="text-right">
                  <StatusPill status={order.status} />
                  <span className="mt-1 block">{inr(order.total)}</span>
                </span>
              </li>
            ))}
            {orders.length === 0 ? <li className="py-4 text-sm text-ink/50">No orders yet.</li> : null}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl">Low on the stones</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {low.map((product) => (
              <li key={product.id} className="flex items-center justify-between py-3 text-sm">
                <span>{product.name}</span>
                <span>{product.stockKg} kg</span>
              </li>
            ))}
            {low.length === 0 ? <li className="py-4 text-sm text-ink/50">Every flour has at least 25 kg.</li> : null}
          </ul>
          <Link to="/admin/flours" className="mt-4 inline-block text-sm text-brass-deep underline underline-offset-4">Edit the shelf</Link>
        </section>
      </div>
    </div>
  )
}
