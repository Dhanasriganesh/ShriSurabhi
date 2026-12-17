import { useState } from 'react'
import Field from '../ui/Field'
import { useCatalog } from '../../context/CatalogContext'
import { useToast } from '../../context/ToastContext'
import { FAMILIES, byShelf, normalizeProduct } from '../../data/catalogue'
import { friendlyError, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

const blank = {
  name: '',
  grain: '',
  family: 'millets',
  tagline: '',
  description: '',
  pricePerKg: '',
  stockKg: '',
  protein: '',
  fiber: '',
  bestFor: '',
  color: '#E4C27A',
  featured: true,
  active: true,
  sort: 20,
}

function toForm(product) {
  return {
    ...blank,
    ...product,
    bestFor: (product.bestFor || []).join(', '),
  }
}

export default function AdminFlours() {
  const { products, saveProduct, deleteProduct } = useCatalog()
  const toast = useToast()
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  useTitle('Flours · Admin')

  const shown = products
    .filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()))
    .slice()
    .sort(byShelf)

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function edit(product) {
    setEditing(product.id)
    setForm(toForm(product))
  }

  async function onSave(event) {
    event.preventDefault()
    setBusy(true)
    try {
      const next = normalizeProduct({ ...form, bestFor: form.bestFor }, editing || undefined)
      if (products.some((product) => product.slug === next.slug && product.id !== next.id)) {
        throw new Error('Another flour already uses that name.')
      }
      if (!editing) {
        next.sort = products.reduce((max, product) => Math.max(max, Number(product.sort) || 0), 0) + 1
      }
      await saveProduct(next)
      toast(editing ? 'Flour updated.' : 'Flour added.')
      setForm(blank)
      setEditing(null)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  async function onDelete() {
    if (!editing) return
    if (!window.confirm('Remove this flour from the shelf?')) return
    setBusy(true)
    try {
      await deleteProduct(editing)
      toast('Flour removed.')
      setForm(blank)
      setEditing(null)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <h1 className="display text-5xl">Flours</h1>
      <p className="mt-2 text-ink/60">Prices are per kilogram. Packs of 5 kg and 10 kg discount themselves in the shop.</p>
      <div className="mt-8 grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <form className="grid gap-3 border border-line bg-foam p-5" onSubmit={onSave}>
          <h2 className="font-display text-3xl">{editing ? 'Edit flour' : 'Add a flour'}</h2>
          <Field label="Name">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Grain">
              <input className="field" value={form.grain} onChange={(event) => set('grain', event.target.value)} />
            </Field>
            <Field label="Family">
              <select className="field" value={form.family} onChange={(event) => set('family', event.target.value)}>
                {FAMILIES.filter((item) => item.id !== 'all').map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Tagline">
            <input className="field" value={form.tagline} onChange={(event) => set('tagline', event.target.value)} />
          </Field>
          <Field label="Description">
            <textarea className="field" value={form.description} onChange={(event) => set('description', event.target.value)} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Price per kg (₹)">
              <input className="field" type="number" min="1" value={form.pricePerKg} onChange={(event) => set('pricePerKg', event.target.value)} required />
            </Field>
            <Field label="Stock (kg)">
              <input className="field" type="number" min="0" value={form.stockKg} onChange={(event) => set('stockKg', event.target.value)} required />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Protein / 100 g">
              <input className="field" value={form.protein} onChange={(event) => set('protein', event.target.value)} />
            </Field>
            <Field label="Fibre / 100 g">
              <input className="field" value={form.fiber} onChange={(event) => set('fiber', event.target.value)} />
            </Field>
          </div>
          <Field label="Best for" hint="Separate dishes with commas.">
            <input className="field" value={form.bestFor} onChange={(event) => set('bestFor', event.target.value)} />
          </Field>
          <Field label="Sack colour">
            <input className="field h-12" type="color" value={form.color} onChange={(event) => set('color', event.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(event) => set('featured', event.target.checked)} />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active} onChange={(event) => set('active', event.target.checked)} />
            On the shelf
          </label>
          <div className="flex flex-wrap gap-2 pt-2">
            <button className="btn btn-solid" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save flour'}</button>
            {editing ? (
              <button className="btn btn-line" type="button" onClick={() => { setEditing(null); setForm(blank) }}>Cancel</button>
            ) : null}
            {editing ? (
              <button className="btn btn-line" type="button" onClick={onDelete}>Remove</button>
            ) : null}
          </div>
        </form>
        <div>
          <input className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a flour" aria-label="Find a flour" />
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {shown.map((product) => (
              <li key={product.id}>
                <button type="button" className="flex w-full items-center justify-between gap-3 py-3 text-left" onClick={() => edit(product)}>
                  <span>
                    <span className="block">{product.name}</span>
                    <span className="text-sm text-ink/50">{product.active === false ? 'Hidden · ' : ''}{product.stockKg} kg</span>
                  </span>
                  <span className="text-sm">{inr(product.pricePerKg)} / kg</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
