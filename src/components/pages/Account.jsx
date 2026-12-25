import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import StatusPill from '../ui/StatusPill'
import { useAuth } from '../../context/AuthContext'
import { useOrderList } from '../../services/hooks'
import { formatDate, inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function Account() {
  const { profile, signOut, updateAccount } = useAuth()
  const { orders, loading } = useOrderList(false)
  const [name, setName] = useState(profile?.name || '')
  const [phone, setPhone] = useState(profile?.phone || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  useTitle('Account · Shri Surabhi Products')

  async function onSave(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await updateAccount({ name, phone })
      setMessage('Saved. / ಉಳಿಸಲಾಗಿದೆ.')
    } catch (err) {
      setError(err.message)
    }
  }

  const first = profile?.name?.split(' ')[0] || 'there'

  return (
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="Account"
        eyebrowKn="ಖಾತೆ"
        title={`Hello, ${first}.`}
        titleKn={`ನಮಸ್ಕಾರ, ${first}.`}
        lede={profile?.email}
      />
      <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <form className="panel grid h-fit gap-3 p-3.5 md:gap-4 md:p-6" onSubmit={onSave}>
          <Field label="Name" labelKn="ಹೆಸರು">
            <input className="field" value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label="Phone" labelKn="ಫೋನ್">
            <input className="field" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </Field>
          {error ? <p className="text-sm text-clay">{error}</p> : null}
          {message ? <p className="text-sm text-moss">{message}</p> : null}
          <div className="flex gap-3">
            <button className="btn btn-solid" type="submit"><Bi en="Save" kn="ಉಳಿಸಿ" /></button>
            <button className="btn btn-line" type="button" onClick={signOut}><Bi en="Sign out" kn="ಹೊರಬನ್ನಿ" /></button>
          </div>
        </form>
        <div>
          <h2 className="display text-[1.55rem] md:text-4xl">Orders</h2>
          <p className="kn mt-1 text-base md:text-2xl">ಆರ್ಡರ್‌ಗಳು</p>
          {loading ? <p className="mt-4 text-ink/60">Opening the order book… <span className="kn block">ಆರ್ಡರ್ ಪುಸ್ತಕ ತೆರೆಯಲಾಗುತ್ತಿದೆ…</span></p> : null}
          {!loading && orders.length === 0 ? <p className="mt-4 text-ink/60">No orders yet. The shelf is open. <span className="kn block">ಇನ್ನೂ ಆರ್ಡರ್ ಇಲ್ಲ. ಕಪಾಟು ತೆರೆದಿದೆ.</span></p> : null}
          <ul className="panel mt-4 divide-y divide-line px-4">
            {orders.map((order) => (
              <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <Link to={`/order/${order.id}`} className="font-display text-xl hover:text-ink md:text-2xl">{order.id}</Link>
                  <p className="text-sm text-ink/55">{formatDate(order.createdAt)} · {order.items?.length || 0} lines</p>
                  <p className="kn text-sm text-ink/55">{order.items?.length || 0} ಸಾಲುಗಳು</p>
                </div>
                <div className="text-right">
                  <StatusPill status={order.status} />
                  <p className="mt-1 text-sm">{inr(order.total)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
