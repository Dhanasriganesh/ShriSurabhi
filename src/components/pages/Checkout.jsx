import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useCatalog } from '../../context/CatalogContext'
import { linePrice } from '../../data/catalogue'
import { createOrder } from '../../services/db'
import { friendlyError, inr, makeId } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function Checkout() {
  const { profile } = useAuth()
  const { items, clear } = useCart()
  const { products } = useCatalog()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: profile?.name || '',
    phone: profile?.phone || '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
    payment: 'cod',
  })
  useTitle('Checkout · Shri Surabhi Products')

  const lines = items.map((item) => {
    const product = products.find((entry) => entry.id === item.productId && entry.active !== false)
    return {
      product,
      productId: item.productId,
      name: product?.name || 'Unavailable',
      nameKn: product?.nameKn || 'ಲಭ್ಯವಿಲ್ಲ',
      packKg: item.packKg,
      qty: item.qty,
      unitPrice: product ? linePrice(product, item.packKg) : 0,
      lineTotal: product ? linePrice(product, item.packKg) * item.qty : 0,
    }
  })
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0)

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setError('')
    if (!lines.length) return setError('Your cart is empty. / ನಿಮ್ಮ ಬುಟ್ಟಿ ಖಾಲಿ ಇದೆ.')
    if (lines.some((line) => !line.product)) return setError('Something in the cart is no longer milled. / ಬುಟ್ಟಿಯಲ್ಲಿ ಇನ್ನು ಬೀಸದ ವಸ್ತು ಇದೆ.')
    if (form.name.trim().length < 2) return setError('Add the name for delivery. / ವಿತರಣೆಗೆ ಹೆಸರು ಬರೆಯಿರಿ.')
    if (!/^\d{10}$/.test(form.phone.trim())) return setError('Enter a 10-digit mobile number. / 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.')
    if (form.address.trim().length < 6) return setError('Add a full address. / ಪೂರ್ಣ ವಿಳಾಸ ಬರೆಯಿರಿ.')
    if (!form.city.trim()) return setError('Add the city. / ಊರು ಬರೆಯಿರಿ.')
    if (!/^\d{6}$/.test(form.pincode.trim())) return setError('Enter a 6-digit PIN code. / 6 ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್ ಬರೆಯಿರಿ.')
    for (const line of lines) {
      const need = line.packKg * line.qty
      if (need > Number(line.product.stockKg)) {
        return setError(`Only ${line.product.stockKg} kg of ${line.product.name} is left. / ${line.product.nameKn || line.product.name} ${line.product.stockKg} ಕೆಜಿ ಮಾತ್ರ ಉಳಿದಿದೆ.`)
      }
    }
    setBusy(true)
    const order = {
      id: makeId('SSF'),
      userId: profile.uid,
      customer: { name: form.name.trim(), email: profile.email, phone: form.phone.trim() },
      shipping: {
        address: form.address.trim(),
        city: form.city.trim(),
        pincode: form.pincode.trim(),
        notes: form.notes.trim(),
      },
      items: lines.map(({ productId, name, packKg, qty, unitPrice, lineTotal }) => ({
        productId, name, packKg, qty, unitPrice, lineTotal,
      })),
      payment: form.payment,
      status: 'pending',
      stockDeducted: false,
      subtotal: total,
      total,
      createdAt: Date.now(),
    }
    try {
      await createOrder(order)
      clear()
      navigate(`/order/${order.id}`)
    } catch (err) {
      setError(friendlyError(err))
      setBusy(false)
    }
  }

  if (!items.length) {
    return (
      <div className="wrap py-24 md:py-36">
        <h1 className="display text-4xl md:text-5xl">Nothing to check out.</h1>
        <p className="kn mt-3 text-2xl md:text-3xl">ಚೆಕ್‌ಔಟ್‌ಗೆ ಏನೂ ಇಲ್ಲ.</p>
        <Link to="/flours" className="btn btn-solid mt-6"><Bi en="Shop products" kn="ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ" /></Link>
      </div>
    )
  }

  return (
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="Checkout"
        eyebrowKn="ಚೆಕ್‌ಔಟ್"
        title="Where should the flour go?"
        titleKn="ಹಿಟ್ಟು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?"
        lede="We confirm the order from the mill, then collect payment on delivery."
        ledeKn="ಗಿರಣಿಯಿಂದ ಆರ್ಡರ್ ದೃಢಪಡಿಸಿ, ನಂತರ ವಿತರಣೆಯ ವೇಳೆ ಪಾವತಿ ಪಡೆಯುತ್ತೇವೆ."
      />
      <form className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]" onSubmit={onSubmit}>
        <div className="panel grid gap-3 p-3.5 md:gap-4 md:p-6">
          <Field label="Name" labelKn="ಹೆಸರು">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
          </Field>
          <Field label="Mobile" labelKn="ಮೊಬೈಲ್">
            <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} inputMode="numeric" required />
          </Field>
          <Field label="Address" labelKn="ವಿಳಾಸ">
            <textarea className="field" value={form.address} onChange={(event) => set('address', event.target.value)} required />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" labelKn="ಊರು">
              <input className="field" value={form.city} onChange={(event) => set('city', event.target.value)} required />
            </Field>
            <Field label="PIN code" labelKn="ಪಿನ್ ಕೋಡ್">
              <input className="field" value={form.pincode} onChange={(event) => set('pincode', event.target.value)} inputMode="numeric" required />
            </Field>
          </div>
          <Field label="Note for the mill" labelKn="ಗಿರಣಿಗೆ ಟಿಪ್ಪಣಿ" hint="Optional. Gate, shop name, or a preferred delivery day." hintKn="ಐಚ್ಛಿಕ. ಗೇಟ್, ಅಂಗಡಿ ಹೆಸರು, ಅಥವಾ ಇಷ್ಟದ ವಿತರಣಾ ದಿನ.">
            <input className="field" value={form.notes} onChange={(event) => set('notes', event.target.value)} />
          </Field>
          <fieldset>
            <legend className="mb-2 text-sm text-ink/70">Payment <span className="kn">ಪಾವತಿ</span></legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                ['cod', 'Cash on delivery', 'ವಿತರಣೆಯ ವೇಳೆ ನಗದು'],
                ['upi', 'UPI when confirmed', 'ದೃಢಪಡಿಸಿದ ನಂತರ ಯುಪಿಐ'],
              ].map(([id, label, labelKn]) => (
                <label key={id} className={`cursor-pointer rounded-[0.85rem] px-3 py-2.5 text-sm ${form.payment === id ? 'bg-ink text-cream shadow-md' : 'border border-line bg-white'}`}>
                  <input className="sr-only" type="radio" name="payment" checked={form.payment === id} onChange={() => set('payment', id)} />
                  <Bi en={label} kn={labelKn} knClassName="text-xs" />
                </label>
              ))}
            </div>
          </fieldset>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          <button className="btn btn-solid w-full md:w-fit" disabled={busy} type="submit">
            {busy ? <Bi en="Placing…" kn="ಆರ್ಡರ್ ಆಗುತ್ತಿದೆ…" /> : <Bi en={`Place order · ${inr(total)}`} kn={`ಆರ್ಡರ್ ಮಾಡಿ · ${inr(total)}`} />}
          </button>
        </div>
        <aside className="panel order-first h-fit p-3.5 md:p-6 lg:order-none">
          <h2 className="display text-[1.45rem] md:text-3xl">Your order</h2>
          <p className="kn mt-1 text-lg md:text-xl">ನಿಮ್ಮ ಆರ್ಡರ್</p>
          <ul className="mt-4 space-y-3 text-sm">
            {lines.map((line) => (
              <li key={`${line.productId}-${line.packKg}`} className="flex justify-between gap-4">
                <span>
                  {line.name}
                  <span className="kn block text-xs">{line.nameKn}</span>
                  <span className="text-ink/50">{line.qty} × {line.packKg} kg</span>
                </span>
                <span>{inr(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t border-line pt-4"><span>Total</span><span>{inr(total)}</span></p>
          <p className="kn mt-1 text-sm">ಒಟ್ಟು</p>
        </aside>
      </form>
    </div>
  )
}
