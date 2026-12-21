import { useState } from 'react'
import AdminHead from './AdminHead'
import { useToast } from '../../context/ToastContext'
import { useMessages } from '../../services/hooks'
import { markMessage } from '../../services/db'
import { formatDate, friendlyError } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function AdminMessages() {
  const { messages, loading } = useMessages()
  const toast = useToast()
  const [open, setOpen] = useState(null)
  useTitle('Enquiries · Admin')
  const selected = messages.find((message) => message.id === open)

  async function choose(message) {
    setOpen(message.id)
    if (message.read) return
    try {
      await markMessage(message.id, true)
    } catch (error) {
      toast(friendlyError(error))
    }
  }

  return (
    <div>
      <AdminHead
        title="Enquiries"
        titleKn="ವಿಚಾರಣೆಗಳು"
        lede="Notes sent from the contact page."
        ledeKn="ಸಂಪರ್ಕ ಪುಟದಿಂದ ಬಂದ ಟಿಪ್ಪಣಿಗಳು."
      />
      <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
        <ul className="panel divide-y divide-line px-3">
          {messages.map((message) => (
            <li key={message.id}>
              <button type="button" className={`w-full py-2.5 text-left ${open === message.id ? 'text-ink' : ''}`} onClick={() => choose(message)}>
                <span className="flex items-center justify-between gap-3">
                  <span className={`truncate text-sm ${message.read ? 'text-ink/70' : 'font-medium'}`}>{message.name}</span>
                  <span className="shrink-0 text-[0.7rem] text-ink/45">{formatDate(message.createdAt)}</span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-ink/55">{message.topic}</span>
              </button>
            </li>
          ))}
          {loading ? <li className="py-3 text-sm text-ink/50">Loading… <span className="kn block">ಲೋಡ್ ಆಗುತ್ತಿದೆ…</span></li> : null}
          {!loading && messages.length === 0 ? <li className="py-3 text-sm text-ink/50">No notes yet. <span className="kn block">ಇನ್ನೂ ಟಿಪ್ಪಣಿಗಳಿಲ್ಲ.</span></li> : null}
        </ul>
        {selected ? (
          <article className="panel p-3 md:p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.14em]">{selected.topic}</p>
            <h2 className="mt-1 font-display text-xl">{selected.name}</h2>
            <p className="mt-1 text-xs text-ink/60">{selected.email}{selected.phone ? ` · ${selected.phone}` : ''}</p>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{selected.message}</p>
          </article>
        ) : (
          <p className="hidden text-sm text-ink/50 lg:block">Choose a note to read it. <span className="kn block">ಓದಲು ಒಂದು ಟಿಪ್ಪಣಿ ಆರಿಸಿ.</span></p>
        )}
      </div>
    </div>
  )
}
