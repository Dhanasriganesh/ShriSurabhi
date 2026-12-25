import { useState } from 'react'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import { useSettings } from '../../context/SettingsContext'
import { createMessage } from '../../services/db'
import { friendlyError, makeId, telHref } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

const topics = [
  { id: 'An order', kn: 'ಆರ್ಡರ್' },
  { id: 'Wholesale', kn: 'ಸಗಟು' },
  { id: 'Which flour to use', kn: 'ಯಾವ ಹಿಟ್ಟು ಬಳಸಬೇಕು' },
  { id: 'Something else', kn: 'ಬೇರೆ ವಿಷಯ' },
]

export default function Contact() {
  const { settings } = useSettings()
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: topics[0].id, message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  useTitle('Contact · Shri Surabhi Products')

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setError('')
    if (form.name.trim().length < 2) return setError('Please add your name. / ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Enter a valid email. / ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ.')
    if (form.message.trim().length < 8) return setError('Tell us a little more so we can reply properly. / ಸರಿಯಾಗಿ ಉತ್ತರಿಸಲು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಬರೆಯಿರಿ.')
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
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="Mill desk"
        eyebrowKn="ಗಿರಣಿ ಕಚೇರಿ"
        title="Write to the people who mill it."
        titleKn="ಬೀಸುವವರಿಗೇ ಬರೆಯಿರಿ."
        lede="Orders, wholesale above 50 kg, or a question about the grain. The note lands with the mill, not a call centre."
        ledeKn="ಆರ್ಡರ್, 50 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚು ಸಗಟು, ಅಥವಾ ಧಾನ್ಯದ ಪ್ರಶ್ನೆ. ಟಿಪ್ಪಣಿ ಕರೆ ಕೇಂದ್ರಕ್ಕಲ್ಲ, ಗಿರಣಿಗೆ ತಲುಪುತ್ತದೆ."
      />
      <div className="wrap grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <aside className="panel space-y-2.5 p-3.5 text-sm leading-relaxed text-ink/75 md:space-y-4 md:p-6">
          {settings.hours ? <p><span className="text-ink">Hours. </span>{settings.hours}</p> : null}
          {settings.hoursKn ? <p className="kn"><span className="text-ink">ಸಮಯ. </span>{settings.hoursKn}</p> : null}
          {settings.address ? <p><span className="text-ink">Dispatch. </span>{settings.address}</p> : null}
          {settings.address ? <p className="kn text-ink/70">ರವಾನೆ ವಿಳಾಸ</p> : null}
          {settings.phone ? <p><a className="underline underline-offset-4" href={telHref(settings.phone)}>{settings.phone}</a></p> : null}
          {settings.email ? <p><a className="underline underline-offset-4" href={`mailto:${settings.email}`}>{settings.email}</a></p> : null}
          <p className="hidden md:block">For a sack or two, the shop is quicker. This desk is for anything the shelf doesn't answer.</p>
          <p className="kn hidden md:block">ಒಂದೆರಡು ಚೀಲಕ್ಕೆ ಅಂಗಡಿಯೇ ವೇಗ. ಕಪಾಟು ಉತ್ತರಿಸದ ವಿಷಯಕ್ಕೆ ಈ ಕಚೇರಿ.</p>
        </aside>
        {sent ? (
          <div className="panel p-5 md:p-8">
            <h2 className="display text-3xl md:text-4xl">The mill has your note.</h2>
            <p className="kn mt-2 text-2xl">ನಿಮ್ಮ ಟಿಪ್ಪಣಿ ಗಿರಣಿಗೆ ತಲುಪಿದೆ.</p>
            <p className="mt-3 text-ink/70">We'll reply to {form.email}.</p>
            <p className="kn mt-1 text-ink/70">{form.email} ಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ.</p>
          </div>
        ) : (
          <form className="panel grid gap-3 p-3.5 md:gap-4 md:p-8" onSubmit={onSubmit}>
            <Field label="Name" labelKn="ಹೆಸರು">
              <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" labelKn="ಇಮೇಲ್">
                <input className="field" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} required />
              </Field>
              <Field label="Phone" labelKn="ಫೋನ್">
                <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} inputMode="tel" />
              </Field>
            </div>
            <Field label="About" labelKn="ವಿಷಯ">
              <select className="field" value={form.topic} onChange={(event) => set('topic', event.target.value)}>
                {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.id} · {topic.kn}</option>)}
              </select>
            </Field>
            <Field label="Message" labelKn="ಸಂದೇಶ">
              <textarea className="field" value={form.message} onChange={(event) => set('message', event.target.value)} required />
            </Field>
            {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
            <button className="btn btn-solid w-full md:w-fit" type="submit" disabled={busy}>
              {busy ? <Bi en="Sending…" kn="ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…" /> : <Bi en="Send to the mill" kn="ಗಿರಣಿಗೆ ಕಳುಹಿಸಿ" />}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
