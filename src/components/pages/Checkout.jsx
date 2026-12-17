import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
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
  useTitle('Checkout · Shri Surabhi Flours')

  const lines = items.map((item) => {
    const product = products.find((entry) => entry.id === item.productId && entry.active !== false)
    return {
      product,
      productId: item.productId,
      name: product?.name || 'Unavailable',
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
    if (!lines.length) return setError('Your cart is empty.')
    if (lines.some((line) => !line.product)) return setError('Something in the cart is no longer milled.')
    if (form.name.trim().length < 2) return setError('Add the name for delivery.')
    if (!/^\d{10}$/.test(form.phone.trim())) return setError('Enter a 10-digit mobile number.')
    if (form.address.trim().length < 6) return setError('Add a full address.')
    if (!form.city.trim()) return setError('Add the city.')
    if (!/^\d{6}$/.test(form.pincode.trim())) return setError('Enter a 6-digit PIN code.')
    for (const line of lines) {
      const need = line.packKg * line.qty
      if (need > Number(line.product.stockKg)) {
        return setError(`Only ${line.product.stockKg} kg of ${line.product.name} is left.`)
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
      <div className="wrap py-36">
        <h1 className="display text-5xl">Nothing to check out.</h1>
        <Link to="/flours" className="btn btn-solid mt-6">Shop flours</Link>
      </div>
    )
  }

  return (
    <div className="pb-20">
      <PageHeader eyebrow="Checkout" title="Where should the flour go?" lede="We confirm the order from the mill, then collect payment on delivery." />
      <form className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]" onSubmit={onSubmit}>
        <div className="grid gap-4">
          <Field label="Name">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
          </Field>
          <Field label="Mobile">
            <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} inputMode="numeric" required />
          </Field>
          <Field label="Address">
            <textarea className="field" value={form.address} onChange={(event) => set('address', event.target.value)} required />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City">
              <input className="field" value={form.city} onChange={(event) => set('city', event.target.value)} required />
            </Field>
            <Field label="PIN code">
              <input className="field" value={form.pincode} onChange={(event) => set('pincode', event.target.value)} inputMode="numeric" required />
            </Field>
          </div>
          <Field label="Note for the mill" hint="Optional. Gate, shop name, or a preferred delivery day.">
            <input className="field" value={form.notes} onChange={(event) => set('notes', event.target.value)} />
          </Field>
          <fieldset>
            <legend className="mb-2 text-sm text-ink/70">Payment</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                ['cod', 'Cash on delivery'],
                ['upi', 'UPI when confirmed'],
              ].map(([id, label]) => (
                <label key={id} className={`cursor-pointer border px-4 py-3 text-sm ${form.payment === id ? 'border-ink bg-ink text-cream' : 'border-line'}`}>
                  <input className="sr-only" type="radio" name="payment" checked={form.payment === id} onChange={() => set('payment', id)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          <button className="btn btn-solid w-fit" disabled={busy} type="submit">{busy ? 'Placing…' : `Place order · ${inr(total)}`}</button>
        </div>
        <aside className="h-fit border border-line bg-foam p-6">
          <h2 className="font-display text-3xl">Your flour</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {lines.map((line) => (
              <li key={`${line.productId}-${line.packKg}`} className="flex justify-between gap-4">
                <span>{line.name}<br /><span className="text-ink/50">{line.qty} × {line.packKg} kg</span></span>
                <span>{inr(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t border-line pt-4"><span>Total</span><span>{inr(total)}</span></p>
        </aside>
      </form>
    </div>
  )
}
