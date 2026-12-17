import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Boot from '../ui/Boot'

export function Protected({ children }) {
  const { profile, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Boot />
  if (!profile) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}

export function AdminRoute({ children }) {
  const { profile, isAdmin, loading } = useAuth()
  if (loading) return <Boot full />
  if (!profile) return <Navigate to="/login" replace state={{ from: '/admin' }} />
  if (!isAdmin) return <Navigate to="/" replace />
  return children
}
