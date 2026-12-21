import { Link } from 'react-router-dom'
import StatusPill from '../ui/StatusPill'
import AdminHead from './AdminHead'
import { useCatalog } from '../../context/CatalogContext'
import { useCustomers, useMessages, useOrderList } from '../../services/hooks'
import { formatDate, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

function Stat({ label, labelKn, value, to }) {
  const body = (
    <div className="panel p-3">
      <p className="text-[0.68rem] uppercase tracking-[0.14em] text-ink/70">{label}</p>
      <p className="kn text-xs text-ink/60">{labelKn}</p>
      <p className="mt-2 font-display text-2xl leading-none">{value}</p>
    </div>
  )
  return to ? <Link to={to}>{body}</Link> : body
}

export default function Dashboard() {
  const { products } = useCatalog()
  const { orders } = useOrderList(true)
  const { messages } = useMessages()
  const { customers } = useCustomers()
  useTitle('Admin · Shri Surabhi Products')

  const open = orders.filter((order) => order.status !== 'cancelled' && order.status !== 'delivered')
  const revenue = orders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0)
  const low = products.filter((product) => product.active !== false && Number(product.stockKg) < 25)
  const unread = messages.filter((message) => !message.read).length

  return (
    <div>
      <AdminHead
        title="Overview"
        titleKn="ಅವಲೋಕನ"
        lede="Orders, stock, and the mill desk in one place."
        ledeKn="ಆರ್ಡರ್, ದಾಸ್ತಾನು ಮತ್ತು ಗಿರಣಿ ಕಚೇರಿ ಒಂದೇ ಕಡೆ."
      />
      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        <Stat label="Open orders" labelKn="ತೆರೆದ ಆರ್ಡರ್‌ಗಳು" value={open.length} to="/admin/orders" />
        <Stat label="Flour sold" labelKn="ಮಾರಾಟವಾದ ಹಿಟ್ಟು" value={inr(revenue)} to="/admin/orders" />
        <Stat label="Customers" labelKn="ಗ್ರಾಹಕರು" value={customers.length} to="/admin/customers" />
        <Stat label="Unread notes" labelKn="ಓದದ ಟಿಪ್ಪಣಿಗಳು" value={unread} to="/admin/messages" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="panel p-3">
          <h2 className="font-display text-lg">Recent orders</h2>
          <p className="kn text-xs text-ink/70">ಇತ್ತೀಚಿನ ಆರ್ಡರ್‌ಗಳು</p>
          <ul className="mt-2 divide-y divide-line">
            {orders.slice(0, 5).map((order) => (
              <li key={order.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0">
                  <span className="block truncate">{order.id}</span>
                  <span className="block truncate text-xs text-ink/50">{order.customer?.name} · {formatDate(order.createdAt)}</span>
                </span>
                <span className="shrink-0 text-right">
                  <StatusPill status={order.status} />
                  <span className="mt-1 block text-xs">{inr(order.total)}</span>
                </span>
              </li>
            ))}
            {orders.length === 0 ? <li className="py-3 text-sm text-ink/50">No orders yet. <span className="kn block">ಇನ್ನೂ ಆರ್ಡರ್ ಇಲ್ಲ.</span></li> : null}
          </ul>
        </section>
        <section className="panel p-3">
          <h2 className="font-display text-lg">Low stock</h2>
          <p className="kn text-xs text-ink/70">ಕಡಿಮೆ ದಾಸ್ತಾನು</p>
          <ul className="mt-2 divide-y divide-line">
            {low.map((product) => (
              <li key={product.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0">
                  <span className="block truncate">{product.name}</span>
                  {product.nameKn ? <span className="kn block truncate text-xs">{product.nameKn}</span> : null}
                </span>
                <span className="shrink-0">{product.stockKg} kg</span>
              </li>
            ))}
            {low.length === 0 ? <li className="py-3 text-sm text-ink/50">Every product has at least 25 kg. <span className="kn block">ಪ್ರತಿ ಉತ್ಪನ್ನಕ್ಕೂ ಕನಿಷ್ಠ 25 ಕೆಜಿ ಇದೆ.</span></li> : null}
          </ul>
          <Link to="/admin/flours" className="mt-3 inline-block text-sm underline underline-offset-4">Edit products · ಉತ್ಪನ್ನ ತಿದ್ದಿ</Link>
        </section>
      </div>
    </div>
  )
}
