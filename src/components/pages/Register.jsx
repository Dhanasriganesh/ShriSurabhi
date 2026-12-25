import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../ui/Field'
import Bi from '../ui/Bi'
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
  useTitle('Create account · Shri Surabhi Products')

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
    <div className="pb-8 pt-[calc(3.9rem+env(safe-area-inset-top))] md:pb-20 md:pt-40">
      <div className="wrap grid items-center gap-4 md:grid-cols-2 md:gap-12">
        <div>
          <p className="eyebrow">Your account</p>
          <p className="kn mt-0.5 text-xs md:text-sm">ನಿಮ್ಮ ಖಾತೆ</p>
          <h1 className="display mt-1.5 text-[1.85rem] md:mt-3 md:text-6xl">Keep a place at the mill.</h1>
          <p className="kn mt-1 text-base md:mt-3 md:text-3xl">ಗಿರಣಿಯಲ್ಲಿ ನಿಮ್ಮ ಸ್ಥಳ ಇರಲಿ.</p>
          <p className="mt-4 hidden max-w-md text-lg text-ink/70 md:block">We'll use this for orders and for the mill desk to reach you.</p>
          <p className="kn mt-2 hidden max-w-md text-ink/70 md:block">ಆರ್ಡರ್‌ಗಳಿಗೆ ಮತ್ತು ಗಿರಣಿ ಕಚೇರಿ ನಿಮ್ಮನ್ನು ತಲುಪಲು ಇದನ್ನು ಬಳಸುತ್ತೇವೆ.</p>
        </div>
        <form className="panel grid gap-3 p-3.5 md:gap-4 md:p-8" onSubmit={onSubmit}>
          <Field label="Name" labelKn="ಹೆಸರು">
            <input className="field" value={form.name} onChange={(event) => set('name', event.target.value)} required autoComplete="name" />
          </Field>
          <Field label="Email" labelKn="ಇಮೇಲ್">
            <input className="field" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Phone" labelKn="ಫೋನ್">
            <input className="field" value={form.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" />
          </Field>
          <Field label="Password" labelKn="ಪಾಸ್‌ವರ್ಡ್" hint="At least 6 characters." hintKn="ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು.">
            <input className="field" type="password" value={form.password} onChange={(event) => set('password', event.target.value)} required autoComplete="new-password" />
          </Field>
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          <button className="btn btn-solid" type="submit" disabled={busy}>
            {busy ? <Bi en="Creating…" kn="ತೆರೆಯಲಾಗುತ್ತಿದೆ…" /> : <Bi en="Create account" kn="ಖಾತೆ ತೆರೆಯಿರಿ" />}
          </button>
          <p className="text-sm text-ink/70">
            Already milling with us? <Link to="/login" state={{ from }} className="text-ink underline underline-offset-4">Sign in</Link>
            <span className="kn mt-1 block">ಈಗಾಗಲೇ ನಮ್ಮೊಂದಿಗಿದ್ದೀರಾ? <Link to="/login" state={{ from }} className="underline underline-offset-4">ಪ್ರವೇಶಿಸಿ</Link></span>
          </p>
        </form>
      </div>
    </div>
  )
}
