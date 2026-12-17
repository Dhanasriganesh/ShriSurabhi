import { useEffect, useState } from 'react'
import Field from '../ui/Field'
import { useSettings } from '../../context/SettingsContext'
import { useToast } from '../../context/ToastContext'
import { friendlyError } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function AdminDesk() {
  const { settings, saveSettings } = useSettings()
  const toast = useToast()
  const [form, setForm] = useState(settings)
  const [busy, setBusy] = useState(false)
  useTitle('Mill desk · Admin')

  useEffect(() => {
    setForm(settings)
  }, [settings])

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    try {
      await saveSettings(form)
      toast('Desk details saved.')
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="display text-5xl">Mill desk</h1>
      <p className="mt-2 text-ink/60">These details show in the footer and on the contact page.</p>
      <form className="mt-8 grid gap-4" onSubmit={onSubmit}>
        <Field label="Phone">
          <input className="field" value={form.phone || ''} onChange={(event) => set('phone', event.target.value)} />
        </Field>
        <Field label="Email">
          <input className="field" type="email" value={form.email || ''} onChange={(event) => set('email', event.target.value)} />
        </Field>
        <Field label="Dispatch address">
          <textarea className="field" value={form.address || ''} onChange={(event) => set('address', event.target.value)} />
        </Field>
        <Field label="Hours">
          <input className="field" value={form.hours || ''} onChange={(event) => set('hours', event.target.value)} />
        </Field>
        <Field label="Short note">
          <textarea className="field" value={form.note || ''} onChange={(event) => set('note', event.target.value)} />
        </Field>
        <button className="btn btn-solid w-fit" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save desk'}</button>
      </form>
    </div>
  )
}
