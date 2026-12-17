import { useState } from 'react'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
import { useSettings } from '../../context/SettingsContext'
import { createMessage } from '../../services/db'
import { friendlyError, makeId, telHref } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

const topics = ['An order', 'Wholesale', 'Which flour to use', 'Something else']

export default function Contact() {
  const { settings } = useSettings()
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: topics[0], message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  useTitle('Contact · Shri Surabhi Flours')

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setError('')
    if (form.name.trim().length < 2) return setError('Please add your name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Enter a valid email.')
    if (form.message.trim().length < 8) return setError('Tell us a little more so we can reply properly.')
    setBusy(true)
    try {
      await createMessage({
        id: makeId('MSG'),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        topic: form.topic,
        message: form.message.trim(),
        read: false,
        createdAt: Date.now(),
      })
      setSent(true)
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="pb-20">
      <PageHeader
        eyebrow="Mill desk"
        title="Write to the people who mill it."
        lede="Orders, wholesale above 50 kg, or a question about the grain. The note lands with the mill, not a call centre."
      />
      <div className="wrap grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <aside className="space-y-4 text-sm leading-relaxed text-ink/75">
          {settings.hours ? <p><span className="text-ink">Hours. </span>{settings.hours}</p> : null}
          {settings.address ? <p><span className="text-ink">Dispatch. </span>{settings.address}</p> : null}
          {settings.phone ? <p><a className="underline underline-offset-4" href={telHref(settings.phone)}>{settings.phone}</a></p> : null}
          {settings.email ? <p><a className="underline underline-offset-4" href={`mailto:${settings.email}`}>{settings.email}</a></p> : null}
          <p>For a sack or two, the shop is quicker. This desk is for anything the shelf doesn't answer.</p>
        </aside>
        {sent ? (
          <div className="border border-line bg-foam p-8">
            <h2 className="display text-4xl">The mill has your note.</h2>
            <p className="mt-3 text-ink/70">We'll reply to {form.email}.</p>
          </div>
        ) : (
          <form className="grid gap-4 border border-line bg-foam p-6 md:p-8" onSubmit={onSubmit}>
            <Field label="Name">
              <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email">
                <input className="field" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} required />
              </Field>
              <Field label="Phone">
                <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} inputMode="tel" />
              </Field>
            </div>
            <Field label="About">
              <select className="field" value={form.topic} onChange={(event) => set('topic', event.target.value)}>
                {topics.map((topic) => <option key={topic}>{topic}</option>)}
              </select>
            </Field>
            <Field label="Message">
              <textarea className="field" value={form.message} onChange={(event) => set('message', event.target.value)} required />
            </Field>
            {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
            <button className="btn btn-solid w-fit" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send to the mill'}</button>
          </form>
        )}
      </div>
    </div>
  )
}
