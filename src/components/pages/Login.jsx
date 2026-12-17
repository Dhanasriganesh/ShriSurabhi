import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../ui/Field'
import { useAuth } from '../../context/AuthContext'
import { firebaseReady } from '../../firebase/config'
import { DEMO_ADMIN } from '../../data/brand'
import { useTitle } from '../../lib/useTitle'

export default function Login() {
  const { profile, loading, signIn, resetPassword } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/account'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  useTitle('Sign in · Shri Surabhi Flours')

  if (!loading && profile) return <Navigate to={from} replace />

  async function onSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setBusy(true)
    try {
      await signIn(email, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function onReset() {
    setError('')
    setNotice('')
    try {
      await resetPassword(email)
      setNotice('A reset link is on its way to that email.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="pb-20 pt-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="display mt-3 text-5xl md:text-6xl">Sign in to the mill.</h1>
          <p className="mt-4 max-w-md text-lg text-ink/70">Orders, reorders, and the admin desk all start here.</p>
        </div>
        <form className="grid gap-4 border border-line bg-foam p-6 md:p-8" onSubmit={onSubmit}>
          <Field label="Email">
            <input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password">
            <input className="field" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" />
          </Field>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          {notice ? <p className="text-sm text-moss">{notice}</p> : null}
          <button className="btn btn-solid" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          <button className="text-left text-sm text-ink/60 underline underline-offset-4" type="button" onClick={onReset}>
            Forgot password
          </button>
          <p className="text-sm text-ink/70">
            New here? <Link to="/register" state={{ from }} className="text-brass-deep underline underline-offset-4">Create an account</Link>
          </p>
          {!firebaseReady ? (
            <p className="border border-line bg-cream p-3 text-sm text-ink/70">
              This browser is standing in until Firebase is connected. Mill admin: {DEMO_ADMIN.email} · {DEMO_ADMIN.password}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  )
}
