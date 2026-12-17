import { Link } from 'react-router-dom'
import Qty from '../ui/Qty'
import PageHeader from '../ui/PageHeader'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useCatalog } from '../../context/CatalogContext'
import { linePrice } from '../../data/catalogue'
import { inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function Cart() {
  const { items, setQty, removeItem } = useCart()
  const { products } = useCatalog()
  const { profile } = useAuth()
  useTitle('Cart · Shri Surabhi Flours')

  const lines = items.map((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    const price = product ? linePrice(product, item.packKg) : 0
    return { ...item, product, price, total: price * item.qty }
  })
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0)
  const blocked = lines.some((line) => !line.product || line.product.active === false)

  return (
    <div className="pb-20">
      <PageHeader eyebrow="Your sack" title="Cart" lede="Weights are packed at the mill. Delivery is confirmed with the desk, and payment is collected on delivery." />
      {lines.length === 0 ? (
        <div className="wrap">
          <p className="text-ink/70">The cart is empty.</p>
          <Link to="/flours" className="btn btn-solid mt-6">Browse flours</Link>
        </div>
      ) : (
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <li key={`${line.productId}-${line.packKg}`} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-3xl">{line.product?.name || 'No longer milled'}</h2>
                  <p className="mt-1 text-sm text-ink/60">{line.packKg} kg · {line.product ? inr(line.price) : '—'}</p>
                </div>
                <div className="flex items-center gap-4">
                  {line.product ? (
                    <Qty
                      value={line.qty}
                      onChange={(qty) => setQty(line.productId, line.packKg, qty)}
                      max={Math.max(1, Math.floor(Number(line.product.stockKg) / line.packKg))}
                    />
                  ) : null}
                  <p className="min-w-16 text-right">{inr(line.total)}</p>
                  <button type="button" className="text-sm text-ink/60 underline underline-offset-4" onClick={() => removeItem(line.productId, line.packKg)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit border border-line bg-foam p-6">
            <p className="flex justify-between text-sm"><span>Flour total</span><span>{inr(subtotal)}</span></p>
            <p className="mt-3 text-sm text-ink/60">Payment on delivery, in cash or by UPI once we confirm the order.</p>
            {blocked ? <p className="mt-3 text-sm text-clay">Remove anything that is no longer on the shelf.</p> : null}
            {profile && !blocked ? (
              <Link to="/checkout" className="btn btn-solid mt-6 w-full">Place the order</Link>
            ) : null}
            {!profile ? (
              <Link to="/login" state={{ from: '/checkout' }} className="btn btn-solid mt-6 w-full">Sign in to order</Link>
            ) : null}
          </aside>
        </div>
      )}
    </div>
  )
}
