import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import Field from '../ui/Field'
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
  useTitle('Account · Shri Surabhi Flours')

  async function onSave(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await updateAccount({ name, phone })
      setMessage('Saved.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="pb-20">
      <PageHeader eyebrow="Account" title={`Hello, ${profile?.name?.split(' ')[0] || 'there'}.`} lede={profile?.email} />
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <form className="grid h-fit gap-4 border border-line bg-foam p-6" onSubmit={onSave}>
          <Field label="Name">
            <input className="field" value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label="Phone">
            <input className="field" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </Field>
          {error ? <p className="text-sm text-clay">{error}</p> : null}
          {message ? <p className="text-sm text-moss">{message}</p> : null}
          <div className="flex gap-3">
            <button className="btn btn-solid" type="submit">Save</button>
            <button className="btn btn-line" type="button" onClick={signOut}>Sign out</button>
          </div>
        </form>
        <div>
          <h2 className="display text-4xl">Orders</h2>
          {loading ? <p className="mt-4 text-ink/60">Opening the order book…</p> : null}
          {!loading && orders.length === 0 ? <p className="mt-4 text-ink/60">No orders yet. The shelf is open.</p> : null}
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {orders.map((order) => (
              <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <Link to={`/order/${order.id}`} className="font-display text-2xl hover:text-brass-deep">{order.id}</Link>
                  <p className="text-sm text-ink/55">{formatDate(order.createdAt)} · {order.items?.length || 0} lines</p>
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
