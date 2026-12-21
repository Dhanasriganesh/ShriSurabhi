import { useEffect, useState } from 'react'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import AdminHead from './AdminHead'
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
      toast('Desk details saved. / ಕಚೇರಿ ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.')
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-xl">
      <AdminHead
        title="Mill desk"
        titleKn="ಗಿರಣಿ ಕಚೇರಿ"
        lede="These details show in the footer and on the contact page."
        ledeKn="ಈ ವಿವರಗಳು ಅಡಿಟಿಪ್ಪಣಿ ಮತ್ತು ಸಂಪರ್ಕ ಪುಟದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ."
      />
      <form className="panel grid gap-2.5 p-3 md:p-4" onSubmit={onSubmit}>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Phone" labelKn="ಫೋನ್">
            <input className="field" value={form.phone || ''} onChange={(event) => set('phone', event.target.value)} />
          </Field>
          <Field label="Email" labelKn="ಇಮೇಲ್">
            <input className="field" type="email" value={form.email || ''} onChange={(event) => set('email', event.target.value)} />
          </Field>
        </div>
        <Field label="Dispatch address" labelKn="ರವಾನೆ ವಿಳಾಸ">
          <textarea className="field" value={form.address || ''} onChange={(event) => set('address', event.target.value)} />
        </Field>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Hours" labelKn="ಸಮಯ">
            <input className="field" value={form.hours || ''} onChange={(event) => set('hours', event.target.value)} />
          </Field>
          <Field label="Hours in Kannada" labelKn="ಕನ್ನಡದಲ್ಲಿ ಸಮಯ">
            <input className="field" value={form.hoursKn || ''} onChange={(event) => set('hoursKn', event.target.value)} />
          </Field>
        </div>
        <Field label="Short note" labelKn="ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ">
          <textarea className="field" value={form.note || ''} onChange={(event) => set('note', event.target.value)} />
        </Field>
        <Field label="Short note in Kannada" labelKn="ಕನ್ನಡದಲ್ಲಿ ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ">
          <textarea className="field" value={form.noteKn || ''} onChange={(event) => set('noteKn', event.target.value)} />
        </Field>
        <button className="btn btn-solid w-full sm:w-fit" type="submit" disabled={busy}>
          {busy ? <Bi en="Saving…" kn="ಉಳಿಸಲಾಗುತ್ತಿದೆ…" /> : <Bi en="Save desk" kn="ಕಚೇರಿ ಉಳಿಸಿ" />}
        </button>
      </form>
    </div>
  )
}
