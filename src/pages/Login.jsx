import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, ChevronDown, ChevronUp } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { initialUsers } from '../data/users.js'
import { homePathForRole } from '../data/modules.js'

// شاشة تسجيل الدخول (القسم 6).
export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showAccounts, setShowAccounts] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = login(username.trim(), password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(homePathForRole(result.user.role), { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-base px-4">
      <div className="w-full max-w-md">
        {/* الشعار */}
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Flame className="h-9 w-9 text-accent" />
            <h1 className="font-heading text-2xl font-extrabold text-text-primary">
              منظومة الوقود الذكية
            </h1>
          </div>
          <p className="text-sm text-text-secondary">
            من الباخرة… إلى المضخة. بشفافية كاملة.
          </p>
        </div>

        {/* النموذج */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-surface-border bg-surface p-6 shadow-xl"
        >
          <div className="mb-4">
            <label className="mb-1.5 block text-sm text-text-secondary">
              اسم المستخدم
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="w-full rounded-lg border border-surface-border bg-base px-3 py-2.5 text-text-primary outline-none transition-colors duration-150 focus:border-accent"
              placeholder="admin"
            />
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm text-text-secondary">
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full rounded-lg border border-surface-border bg-base px-3 py-2.5 text-text-primary outline-none transition-colors duration-150 focus:border-accent"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-accent py-2.5 font-heading font-bold text-base text-[#0B1626] transition-opacity duration-150 hover:opacity-90"
          >
            تسجيل الدخول
          </button>
        </form>

        {/* صندوق حسابات العرض التجريبي */}
        <div className="mt-4 rounded-xl border border-surface-border bg-surface/60">
          <button
            type="button"
            onClick={() => setShowAccounts((s) => !s)}
            className="flex w-full items-center justify-between px-4 py-3 text-sm text-text-secondary"
          >
            <span>حسابات العرض التجريبي</span>
            {showAccounts ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {showAccounts && (
            <div className="border-t border-surface-border px-4 py-3">
              <table className="w-full text-right text-xs tabular-nums">
                <thead className="text-text-secondary">
                  <tr>
                    <th className="pb-2 font-medium">المستخدم</th>
                    <th className="pb-2 font-medium">كلمة المرور</th>
                    <th className="pb-2 font-medium">الدور</th>
                  </tr>
                </thead>
                <tbody className="text-text-primary">
                  {initialUsers.map((u) => (
                    <tr key={u.id} className="border-t border-surface-border/50">
                      <td className="py-1.5">{u.username}</td>
                      <td className="py-1.5">{u.password}</td>
                      <td className="py-1.5 text-text-secondary">{u.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* رابط "عن المنظومة" في التذييل (مبدأ العزل الأمني — يُبنى لاحقًا) */}
        <div className="mt-6 text-center text-xs text-text-secondary">
          <span className="opacity-70">عن المنظومة</span>
        </div>
      </div>
    </div>
  )
}
