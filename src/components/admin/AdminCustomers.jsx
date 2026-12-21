import { useState } from 'react'
import AdminHead from './AdminHead'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useCustomers } from '../../services/hooks'
import { setUserRole } from '../../services/db'
import { formatDate, friendlyError } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function AdminCustomers() {
  const { customers, loading } = useCustomers()
  const { profile } = useAuth()
  const toast = useToast()
  const [busy, setBusy] = useState('')
  useTitle('Customers · Admin')

  async function toggle(person) {
    const role = person.role === 'admin' ? 'customer' : 'admin'
    setBusy(person.uid)
    try {
      await setUserRole(person.uid, role)
      toast(role === 'admin' ? `${person.name} can use the desk. / ${person.name} ಕಚೇರಿ ಬಳಸಬಹುದು.` : `${person.name} is a customer again. / ${person.name} ಮತ್ತೆ ಗ್ರಾಹಕ.`)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy('')
    }
  }

  return (
    <div>
      <AdminHead
        title="Customers"
        titleKn="ಗ್ರಾಹಕರು"
        lede="People with an account. Admins can run this desk."
        ledeKn="ಖಾತೆ ಇರುವವರು. ನಿರ್ವಾಹಕರು ಈ ಕಚೇರಿ ನಡೆಸಬಹುದು."
      />
      {loading ? <p className="mb-3 text-sm text-ink/50">Loading… <span className="kn block">ಲೋಡ್ ಆಗುತ್ತಿದೆ…</span></p> : null}

      <div className="grid gap-2 md:hidden">
        {customers.map((person) => (
          <article key={person.uid} className="panel p-3">
            <p className="text-sm">{person.name}</p>
            <p className="truncate text-xs text-ink/55">{person.email}</p>
            <p className="mt-1 text-xs text-ink/50">{person.phone || '—'} · {formatDate(person.createdAt)}</p>
            <button
              type="button"
              className="mt-2 rounded-full bg-paper px-3 py-1.5 text-xs"
              disabled={busy === person.uid || person.uid === profile?.uid}
              onClick={() => toggle(person)}
            >
              {person.role === 'admin' ? 'Admin · ನಿರ್ವಾಹಕ' : 'Customer · ಗ್ರಾಹಕ'}
            </button>
          </article>
        ))}
      </div>

      <div className="panel hidden overflow-x-auto p-2 md:block">
        <table className="sheet">
          <thead>
            <tr>
              <th>Name · ಹೆಸರು</th>
              <th>Email · ಇಮೇಲ್</th>
              <th>Phone · ಫೋನ್</th>
              <th>Since · ಇಂದ</th>
              <th>Role · ಪಾತ್ರ</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((person) => (
              <tr key={person.uid}>
                <td>{person.name}</td>
                <td>{person.email}</td>
                <td>{person.phone || '—'}</td>
                <td>{formatDate(person.createdAt)}</td>
                <td>
                  <button
                    type="button"
                    className="text-sm underline underline-offset-4"
                    disabled={busy === person.uid || person.uid === profile?.uid}
                    onClick={() => toggle(person)}
                  >
                    {person.role === 'admin' ? 'Admin · ನಿರ್ವಾಹಕ' : 'Customer · ಗ್ರಾಹಕ'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!loading && customers.length === 0 ? <p className="panel mt-2 px-3 py-4 text-sm text-ink/50">No accounts yet. <span className="kn block">ಇನ್ನೂ ಖಾತೆಗಳಿಲ್ಲ.</span></p> : null}
    </div>
  )
}
