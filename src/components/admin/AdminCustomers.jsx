import { useState } from 'react'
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
      toast(role === 'admin' ? `${person.name} can use the desk.` : `${person.name} is a customer again.`)
    } catch (error) {
      toast(friendlyError(error))
    } finally {
      setBusy('')
    }
  }

  return (
    <div>
      <h1 className="display text-5xl">Customers</h1>
      <p className="mt-2 text-ink/60">People with an account. Admins can run this desk.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="sheet">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Since</th>
              <th>Role</th>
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
                    {person.role === 'admin' ? 'Admin' : 'Customer'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading ? <p className="py-4 text-sm text-ink/50">Loading…</p> : null}
        {!loading && customers.length === 0 ? <p className="py-4 text-sm text-ink/50">No accounts yet.</p> : null}
      </div>
    </div>
  )
}
