import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { initialUsers } from '../data/users.js'
import { createAuditEntry } from '../utils/audit.js'

// الحالة المركزية للمنظومة (القسم 3).
// كل شيء في الذاكرة فقط — ممنوع localStorage / sessionStorage.
//
// المرحلة 1 تركّز على: المستخدم الحالي + تسجيل الدخول/الخروج + سجل العمليات
// (بالقدر اللازم لحماية المسارات). البيانات الوهمية الكاملة تُضاف في المرحلة 2.

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [users, setUsers] = useState(initialUsers)
  const [currentUser, setCurrentUser] = useState(null)
  const [auditLog, setAuditLog] = useState([])

  // إضافة إدخال إلى سجل العمليات (أحدث أولًا).
  const logAction = useCallback(({ user, role, action, details }) => {
    const entry = createAuditEntry({ user, role, action, details })
    setAuditLog((prev) => [entry, ...prev])
    return entry
  }, [])

  // تسجيل دخول شكلي: يطابق ضد الحسابات المحضّرة فقط.
  const login = useCallback(
    (username, password) => {
      const match = users.find(
        (u) => u.username === username && u.password === password,
      )
      if (!match) {
        return { ok: false, error: 'بيانات الدخول غير صحيحة' }
      }
      const stamped = { ...match, lastLogin: new Date().toISOString() }
      setUsers((prev) => prev.map((u) => (u.id === match.id ? stamped : u)))
      setCurrentUser(stamped)
      logAction({
        user: stamped.username,
        role: stamped.role,
        action: 'تسجيل دخول ناجح',
        details: `الدور: ${stamped.name}`,
      })
      return { ok: true, user: stamped }
    },
    [users, logAction],
  )

  const logout = useCallback(() => {
    if (currentUser) {
      logAction({
        user: currentUser.username,
        role: currentUser.role,
        action: 'تسجيل خروج',
        details: '',
      })
    }
    setCurrentUser(null)
  }, [currentUser, logAction])

  const value = useMemo(
    () => ({
      users,
      currentUser,
      auditLog,
      login,
      logout,
      logAction,
    }),
    [users, currentUser, auditLog, login, logout, logAction],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return ctx
}
