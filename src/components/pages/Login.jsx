import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
import Logo from '../ui/Logo'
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
  useTitle('Sign in · Shri Surabhi Products')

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
      setNotice('A reset link is on its way to that email. / ಆ ಇಮೇಲ್‌ಗೆ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಹೋಗುತ್ತಿದೆ.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="pb-8 pt-[calc(3.9rem+env(safe-area-inset-top))] md:pb-20 md:pt-40">
      <div className="wrap grid items-center gap-4 md:grid-cols-2 md:gap-12">
        <div>
          <div className="hidden md:block">
            <Logo size="hero" />
          </div>
          <p className="eyebrow md:mt-6">Your account</p>
          <p className="kn mt-0.5 text-xs md:text-sm">ನಿಮ್ಮ ಖಾತೆ</p>
          <h1 className="display mt-1.5 text-[1.85rem] md:mt-3 md:text-6xl">Sign in to the mill.</h1>
          <p className="kn mt-1 text-base md:mt-3 md:text-3xl">ಗಿರಣಿಗೆ ಪ್ರವೇಶಿಸಿ.</p>
          <p className="mt-4 hidden max-w-md text-lg text-ink/70 md:block">Orders, reorders, and the admin desk all start here.</p>
          <p className="kn mt-2 hidden max-w-md text-ink/70 md:block">ಆರ್ಡರ್, ಮರು ಆರ್ಡರ್ ಮತ್ತು ನಿರ್ವಾಹಕ ಕಚೇರಿ ಇಲ್ಲಿಂದಲೇ ಶುರು.</p>
        </div>
        <form className="panel grid gap-3 p-3.5 md:gap-4 md:p-8" onSubmit={onSubmit}>
          <Field label="Email" labelKn="ಇಮೇಲ್">
            <input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password" labelKn="ಪಾಸ್‌ವರ್ಡ್">
            <input className="field" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" />
          </Field>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          {notice ? <p className="text-sm text-moss">{notice}</p> : null}
          <button className="btn btn-solid" type="submit" disabled={busy}>
            {busy ? <Bi en="Signing in…" kn="ಪ್ರವೇಶಿಸಲಾಗುತ್ತಿದೆ…" /> : <Bi en="Sign in" kn="ಪ್ರವೇಶಿಸಿ" />}
          </button>
          <button className="text-left text-sm text-ink/60 underline underline-offset-4" type="button" onClick={onReset}>
            <Bi en="Forgot password" kn="ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ" />
          </button>
          <p className="text-sm text-ink/70">
            New here? <Link to="/register" state={{ from }} className="text-ink underline underline-offset-4">Create an account</Link>
            <span className="kn mt-1 block">ಹೊಸಬರೇ? <Link to="/register" state={{ from }} className="underline underline-offset-4">ಖಾತೆ ತೆರೆಯಿರಿ</Link></span>
          </p>
          {!firebaseReady ? (
            <p className="rounded-2xl bg-paper p-3 text-sm text-ink/70">
              This browser is standing in until Firebase is connected. Mill admin: {DEMO_ADMIN.email} · {DEMO_ADMIN.password}
              <span className="kn mt-1 block">ಫೈರ್‌ಬೇಸ್ ಸಂಪರ್ಕವಾಗುವವರೆಗೆ ಈ ಬ್ರೌಸರ್ ಬದಲಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.</span>
            </p>
          ) : null}
        </form>
      </div>
    </div>
  )
}
