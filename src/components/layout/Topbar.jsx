import { useNavigate } from 'react-router-dom'
import { LogOut, UserCircle2 } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

// الشريط العلوي: اسم المستخدم/الدور + زر تسجيل الخروج.
export default function Topbar({ title }) {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex items-center justify-between border-b border-surface-border bg-surface/60 px-6 py-3">
      <h1 className="font-heading text-lg font-bold text-text-primary">{title}</h1>

      <div className="flex items-center gap-4">
        {currentUser && (
          <div className="flex items-center gap-2 text-sm">
            <UserCircle2 className="h-6 w-6 text-text-secondary" />
            <div className="leading-tight">
              <div className="text-text-primary">{currentUser.name}</div>
              <div className="text-xs text-text-secondary">
                @{currentUser.username}
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-surface-border px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:border-danger hover:text-danger"
        >
          <LogOut className="h-4 w-4" />
          <span>خروج</span>
        </button>
      </div>
    </header>
  )
}
