import { useState } from 'react'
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
      <h1 className="display text-5xl">Enquiries</h1>
      <p className="mt-2 text-ink/60">Notes sent from the contact page.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <ul className="divide-y divide-line border-y border-line">
          {messages.map((message) => (
            <li key={message.id}>
              <button type="button" className="w-full py-3 text-left" onClick={() => choose(message)}>
                <span className="flex items-center justify-between gap-3">
                  <span className={message.read ? 'text-ink/70' : 'font-medium'}>{message.name}</span>
                  <span className="text-xs text-ink/45">{formatDate(message.createdAt)}</span>
                </span>
                <span className="mt-1 block text-sm text-ink/55">{message.topic}</span>
              </button>
            </li>
          ))}
          {loading ? <li className="py-4 text-sm text-ink/50">Loading…</li> : null}
          {!loading && messages.length === 0 ? <li className="py-4 text-sm text-ink/50">No notes yet.</li> : null}
        </ul>
        {selected ? (
          <article className="border border-line bg-foam p-5">
            <p className="eyebrow">{selected.topic}</p>
            <h2 className="mt-2 font-display text-3xl">{selected.name}</h2>
            <p className="mt-2 text-sm text-ink/60">{selected.email}{selected.phone ? ` · ${selected.phone}` : ''}</p>
            <p className="mt-5 whitespace-pre-wrap leading-relaxed">{selected.message}</p>
          </article>
        ) : (
          <p className="text-sm text-ink/50">Choose a note to read it.</p>
        )}
      </div>
    </div>
  )
}
