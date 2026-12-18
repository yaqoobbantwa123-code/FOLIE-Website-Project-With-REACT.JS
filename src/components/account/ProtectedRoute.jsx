import { Navigate, useLocation } from 'react-router-dom'
import { useAccountStore } from '@/store/accountStore'

/**
 * Client-side guard for the account area. This is a demo: the "session" is a
 * persisted object in localStorage, not a verified server session. Routes that
 * require an account redirect to sign-in and return here afterwards.
 */
export default function ProtectedRoute({ children }) {
  const user = useAccountStore((state) => state.user)
  const location = useLocation()

  if (!user) {
    return <Navigate to="/auth/login" replace state={{ from: location.pathname }} />
  }

  return children
}
