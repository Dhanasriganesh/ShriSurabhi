import { useState } from 'react'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import ProductVisual from '../product/ProductVisual'
import AdminHead from './AdminHead'
import { useCatalog } from '../../context/CatalogContext'
import { useToast } from '../../context/ToastContext'
import { FAMILIES, byShelf, normalizeProduct } from '../../data/catalogue'
import { friendlyError, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

const blank = {
  name: '',
  nameKn: '',
  grain: '',
  grainKn: '',
  family: 'millets',
  tagline: '',
  taglineKn: '',
  description: '',
  descriptionKn: '',
  pricePerKg: '',
  stockKg: '',
  protein: '',
  fiber: '',
  bestFor: '',
  bestForKn: '',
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
    bestForKn: (product.bestForKn || []).join(', '),
  }
}

export default function AdminFlours() {
  const { products, saveProduct, deleteProduct } = useCatalog()
  const toast = useToast()
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  useTitle('Products · Admin')

  const shown = products
    .filter((product) => `${product.name} ${product.nameKn || ''}`.toLowerCase().includes(query.trim().toLowerCase()))
    .slice()
    .sort(byShelf)

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function edit(product) {
    setEditing(product.id)
    setForm(toForm(product))
    setFormOpen(true)
  }

  async function onSave(event) {
    event.preventDefault()
    setBusy(true)
    try {
      const next = normalizeProduct({ ...form, bestFor: form.bestFor, bestForKn: form.bestForKn }, editing || undefined)
      if (products.some((product) => product.slug === next.slug && product.id !== next.id)) {
        throw new Error('Another product already uses that name. / ಆ ಹೆಸರನ್ನು ಇನ್ನೊಂದು ಉತ್ಪನ್ನ ಬಳಸುತ್ತಿದೆ.')
      }
      if (!editing) {
        next.sort = products.reduce((max, product) => Math.max(max, Number(product.sort) || 0), 0) + 1
      }
      await saveProduct(next)
      toast(editing ? 'Product updated. / ಉತ್ಪನ್ನ ನವೀಕರಿಸಲಾಗಿದೆ.' : 'Product added. / ಉತ್ಪನ್ನ ಸೇರಿಸಲಾಗಿದೆ.')
      setForm(blank)
      setEditing(null)
      setFormOpen(false)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  async function onDelete() {
    if (!editing) return
    if (!window.confirm('Remove this product from the shelf? / ಈ ಉತ್ಪನ್ನವನ್ನು ಕಪಾಟಿನಿಂದ ತೆಗೆಯಬೇಕೇ?')) return
    setBusy(true)
    try {
      await deleteProduct(editing)
      toast('Product removed. / ಉತ್ಪನ್ನ ತೆಗೆಯಲಾಗಿದೆ.')
      setForm(blank)
      setEditing(null)
      setFormOpen(false)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <AdminHead
        title="Products"
        titleKn="ಉತ್ಪನ್ನಗಳು"
        lede="Prices are per kilogram. 5 kg and 10 kg packs discount themselves in the shop."
        ledeKn="ಬೆಲೆ ಪ್ರತಿ ಕೆಜಿಗೆ. 5 ಕೆಜಿ ಮತ್ತು 10 ಕೆಜಿ ಪ್ಯಾಕ್‌ಗಳಿಗೆ ಅಂಗಡಿಯಲ್ಲಿ ರಿಯಾಯಿತಿ ಬರುತ್ತದೆ."
        action={(
          <button
            type="button"
            className="btn btn-solid xl:hidden"
            onClick={() => { setEditing(null); setForm(blank); setFormOpen(true) }}
          >
            <Bi en="Add product" kn="ಉತ್ಪನ್ನ ಸೇರಿಸಿ" />
          </button>
        )}
      />
      <div className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
        <form className={`panel gap-2.5 p-3 md:p-4 ${formOpen ? 'grid' : 'hidden xl:grid'}`} onSubmit={onSave}>
          <h2 className="font-display text-lg">{editing ? 'Edit product' : 'Add a product'}</h2>
          <p className="kn text-xs">{editing ? 'ಉತ್ಪನ್ನ ತಿದ್ದಿ' : 'ಉತ್ಪನ್ನ ಸೇರಿಸಿ'}</p>
          <Field label="Name" labelKn="ಹೆಸರು">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
          </Field>
          <Field label="Name in Kannada" labelKn="ಕನ್ನಡ ಹೆಸರು">
            <input className="field" value={form.nameKn} onChange={(event) => set('nameKn', event.target.value)} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Grain" labelKn="ಧಾನ್ಯ">
              <input className="field" value={form.grain} onChange={(event) => set('grain', event.target.value)} />
            </Field>
            <Field label="Grain in Kannada" labelKn="ಕನ್ನಡ ಧಾನ್ಯ">
              <input className="field" value={form.grainKn} onChange={(event) => set('grainKn', event.target.value)} />
            </Field>
          </div>
          <Field label="Family" labelKn="ವರ್ಗ">
            <select className="field" value={form.family} onChange={(event) => set('family', event.target.value)}>
              {FAMILIES.filter((item) => item.id !== 'all').map((item) => (
                <option key={item.id} value={item.id}>{item.label} · {item.labelKn}</option>
              ))}
            </select>
          </Field>
          <Field label="Tagline" labelKn="ಟ್ಯಾಗ್‌ಲೈನ್">
            <input className="field" value={form.tagline} onChange={(event) => set('tagline', event.target.value)} />
          </Field>
          <Field label="Tagline in Kannada" labelKn="ಕನ್ನಡ ಟ್ಯಾಗ್‌ಲೈನ್">
            <input className="field" value={form.taglineKn} onChange={(event) => set('taglineKn', event.target.value)} />
          </Field>
          <Field label="Description" labelKn="ವಿವರಣೆ">
            <textarea className="field" value={form.description} onChange={(event) => set('description', event.target.value)} />
          </Field>
          <Field label="Description in Kannada" labelKn="ಕನ್ನಡ ವಿವರಣೆ">
            <textarea className="field" value={form.descriptionKn} onChange={(event) => set('descriptionKn', event.target.value)} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Price per kg (₹)" labelKn="ಪ್ರತಿ ಕೆಜಿ ಬೆಲೆ (₹)">
              <input className="field" type="number" min="1" value={form.pricePerKg} onChange={(event) => set('pricePerKg', event.target.value)} required />
            </Field>
            <Field label="Stock (kg)" labelKn="ದಾಸ್ತಾನು (ಕೆಜಿ)">
              <input className="field" type="number" min="0" value={form.stockKg} onChange={(event) => set('stockKg', event.target.value)} required />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Protein / 100 g" labelKn="ಪ್ರೋಟೀನ್ / 100 ಗ್ರಾಂ">
              <input className="field" value={form.protein} onChange={(event) => set('protein', event.target.value)} />
            </Field>
            <Field label="Fibre / 100 g" labelKn="ನಾರು / 100 ಗ್ರಾಂ">
              <input className="field" value={form.fiber} onChange={(event) => set('fiber', event.target.value)} />
            </Field>
          </div>
          <Field label="Best for" labelKn="ಯಾವುದಕ್ಕೆ ಉತ್ತಮ" hint="Separate dishes with commas." hintKn="ಖಾದ್ಯಗಳನ್ನು ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ.">
            <input className="field" value={form.bestFor} onChange={(event) => set('bestFor', event.target.value)} />
          </Field>
          <Field label="Best for in Kannada" labelKn="ಕನ್ನಡದಲ್ಲಿ ಯಾವುದಕ್ಕೆ">
            <input className="field" value={form.bestForKn} onChange={(event) => set('bestForKn', event.target.value)} />
          </Field>
          <Field label="Sack colour" labelKn="ಚೀಲದ ಬಣ್ಣ">
            <input className="field h-12" type="color" value={form.color} onChange={(event) => set('color', event.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(event) => set('featured', event.target.checked)} />
            Featured · ವಿಶೇಷ
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active} onChange={(event) => set('active', event.target.checked)} />
            On the shelf · ಕಪಾಟಿನಲ್ಲಿ
          </label>
          <div className="flex flex-wrap gap-2 pt-2">
            <button className="btn btn-solid" type="submit" disabled={busy}>
              {busy ? <Bi en="Saving…" kn="ಉಳಿಸಲಾಗುತ್ತಿದೆ…" /> : <Bi en="Save product" kn="ಉತ್ಪನ್ನ ಉಳಿಸಿ" />}
            </button>
            {editing || formOpen ? (
              <button className="btn btn-line" type="button" onClick={() => { setEditing(null); setForm(blank); setFormOpen(false) }}><Bi en="Cancel" kn="ರದ್ದು" /></button>
            ) : null}
            {editing ? (
              <button className="btn btn-line" type="button" onClick={onDelete}><Bi en="Remove" kn="ತೆಗೆದುಹಾಕಿ" /></button>
            ) : null}
          </div>
        </form>
        <div>
          <input className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a product / ಉತ್ಪನ್ನ ಹುಡುಕಿ" aria-label="Find a product" />
          <ul className="panel mt-3 divide-y divide-line px-3">
            {shown.map((product) => (
              <li key={product.id}>
                <button type="button" className="flex w-full items-center justify-between gap-3 py-2.5 text-left" onClick={() => edit(product)}>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="grid h-11 w-10 shrink-0 place-items-center rounded-xl bg-paper">
                      <ProductVisual product={product} className="h-11 w-10" markClassName="h-9" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm">{product.name}</span>
                      {product.nameKn ? <span className="kn block truncate text-xs">{product.nameKn}</span> : null}
                      <span className="text-xs text-ink/50">{product.active === false ? 'Hidden · ಮರೆಮಾಡಲಾಗಿದೆ · ' : ''}{product.stockKg} kg</span>
                    </span>
                  </span>
                  <span className="shrink-0 text-xs md:text-sm">{inr(product.pricePerKg)} / kg</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
