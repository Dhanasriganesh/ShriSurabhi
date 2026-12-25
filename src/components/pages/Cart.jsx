import { Link } from 'react-router-dom'
import Qty from '../ui/Qty'
import PageHeader from '../ui/PageHeader'
import Bi from '../ui/Bi'
import ProductVisual from '../product/ProductVisual'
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
  useTitle('Cart · Shri Surabhi Products')

  const lines = items.map((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    const price = product ? linePrice(product, item.packKg) : 0
    return { ...item, product, price, total: price * item.qty }
  })
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0)
  const blocked = lines.some((line) => !line.product || line.product.active === false)

  return (
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="Your sack"
        eyebrowKn="ನಿಮ್ಮ ಚೀಲ"
        title="Cart"
        titleKn="ಬುಟ್ಟಿ"
        lede="Weights are packed at the mill. Delivery is confirmed with the desk, and payment is collected on delivery."
        ledeKn="ತೂಕವನ್ನು ಗಿರಣಿಯಲ್ಲಿ ಪ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ. ವಿತರಣೆಯನ್ನು ಕಚೇರಿ ದೃಢಪಡಿಸುತ್ತದೆ, ಪಾವತಿ ವಿತರಣೆಯ ವೇಳೆ."
      />
      {lines.length === 0 ? (
        <div className="wrap panel p-4 md:p-6">
          <p className="text-ink/70">The cart is empty.</p>
          <p className="kn mt-1 text-ink/70">ಬುಟ್ಟಿ ಖಾಲಿ ಇದೆ.</p>
          <Link to="/flours" className="btn btn-solid mt-4"><Bi en="Browse products" kn="ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ" /></Link>
        </div>
      ) : (
        <div className="wrap grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:gap-10">
          <ul className="grid gap-3">
            {lines.map((line) => (
              <li key={`${line.productId}-${line.packKg}`} className="panel flex flex-col gap-2.5 p-2.5 sm:flex-row sm:items-center sm:justify-between md:gap-4 md:p-4">
                <div className="flex items-center gap-2.5 md:gap-4">
                  {line.product ? (
                    <div className="grid h-14 w-12 place-items-center rounded-[0.8rem] bg-paper md:h-20 md:w-16">
                      <ProductVisual product={line.product} className="h-14 w-12 md:h-20 md:w-16" markClassName="h-12 md:h-16" />
                    </div>
                  ) : null}
                  <div>
                    <h2 className="text-[0.95rem] font-semibold md:font-display md:text-3xl md:font-normal">{line.product?.name || 'No longer milled'}</h2>
                    {line.product?.nameKn ? <p className="kn text-xs md:text-lg">{line.product.nameKn}</p> : <p className="kn text-xs md:text-lg">ಇನ್ನು ಬೀಸುವುದಿಲ್ಲ</p>}
                    <p className="mt-0.5 text-xs text-ink/60 md:text-sm">{line.packKg} kg · {line.product ? inr(line.price) : '—'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-4">
                  {line.product ? (
                    <Qty
                      value={line.qty}
                      onChange={(qty) => setQty(line.productId, line.packKg, qty)}
                      max={Math.max(1, Math.floor(Number(line.product.stockKg) / line.packKg))}
                    />
                  ) : null}
                  <p className="min-w-14 text-right text-sm font-semibold">{inr(line.total)}</p>
                  <button type="button" className="rounded-lg bg-paper px-2.5 py-1.5 text-xs text-ink/70" onClick={() => removeItem(line.productId, line.packKg)}>
                    <Bi en="Remove" kn="ತೆಗೆದುಹಾಕಿ" knClassName="text-[0.65rem]" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="panel h-fit p-3.5 md:p-6">
            <p className="flex justify-between text-sm"><span>Product total</span><span>{inr(subtotal)}</span></p>
            <p className="kn mt-1 text-sm text-ink/70">ಉತ್ಪನ್ನದ ಒಟ್ಟು</p>
            <p className="mt-3 hidden text-sm text-ink/60 md:block">Payment on delivery, in cash or by UPI once we confirm the order.</p>
            <p className="kn mt-1 hidden text-sm text-ink/60 md:block">ಆರ್ಡರ್ ದೃಢಪಡಿಸಿದ ನಂತರ ವಿತರಣೆಯ ವೇಳೆ ನಗದು ಅಥವಾ ಯುಪಿಐ.</p>
            {blocked ? (
              <p className="mt-3 text-sm text-clay">
                Remove anything that is no longer on the shelf.
                <span className="kn mt-1 block">ಕಪಾಟಿನಲ್ಲಿ ಇಲ್ಲದ್ದನ್ನು ತೆಗೆದುಹಾಕಿ.</span>
              </p>
            ) : null}
            {profile && !blocked ? (
              <Link to="/checkout" className="btn btn-solid mt-6 w-full"><Bi en="Place the order" kn="ಆರ್ಡರ್ ಮಾಡಿ" /></Link>
            ) : null}
            {!profile ? (
              <Link to="/login" state={{ from: '/checkout' }} className="btn btn-solid mt-6 w-full"><Bi en="Sign in to order" kn="ಆರ್ಡರ್‌ಗೆ ಪ್ರವೇಶಿಸಿ" /></Link>
            ) : null}
          </aside>
        </div>
      )}
    </div>
  )
}
