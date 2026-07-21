import { useEffect, useRef } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { canAccessPath } from '../data/modules.js'

// حارس المسارات (القسم 5):
// - غير مسجّل الدخول → إعادة توجيه لشاشة الدخول.
// - مسجّل لكن بلا صلاحية → صفحة "غير مصرح" + تسجيل "محاولة وصول غير مصرح".
export default function ProtectedRoute({ children }) {
  const { currentUser, logAction } = useApp()
  const location = useLocation()

  const allowed = currentUser && canAccessPath(currentUser.role, location.pathname)
  const denied = currentUser && !allowed

  // تسجيل محاولة الوصول غير المصرح (مرة واحدة لكل مسار مرفوض).
  const loggedPathRef = useRef(null)
  useEffect(() => {
    if (denied && loggedPathRef.current !== location.pathname) {
      loggedPathRef.current = location.pathname
      logAction({
        user: currentUser.username,
        role: currentUser.role,
        action: 'محاولة وصول غير مصرح',
        details: `المسار: ${location.pathname}`,
      })
    }
  }, [denied, location.pathname, currentUser, logAction])

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (!allowed) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
