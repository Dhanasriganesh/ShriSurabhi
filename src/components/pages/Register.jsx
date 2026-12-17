import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../ui/Field'
import { useAuth } from '../../context/AuthContext'
import { useTitle } from '../../lib/useTitle'

export default function Register() {
  const { profile, loading, signUp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/account'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useTitle('Create account · Shri Surabhi Flours')

  if (!loading && profile) return <Navigate to={from} replace />

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signUp(form)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="pb-20 pt-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="display mt-3 text-5xl md:text-6xl">Keep a place at the mill.</h1>
          <p className="mt-4 max-w-md text-lg text-ink/70">We'll use this for orders and for the mill desk to reach you.</p>
        </div>
        <form className="grid gap-4 border border-line bg-foam p-6 md:p-8" onSubmit={onSubmit}>
          <Field label="Name">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required autoComplete="name" />
          </Field>
          <Field label="Email">
            <input className="field" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Phone">
            <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" />
          </Field>
          <Field label="Password" hint="At least 6 characters.">
            <input className="field" type="password" value={form.password} onChange={(event) => set('password', event.target.value)} required autoComplete="new-password" />
          </Field>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          <button className="btn btn-solid" type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
          <p className="text-sm text-ink/70">
            Already milling with us? <Link to="/login" state={{ from }} className="text-brass-deep underline underline-offset-4">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
