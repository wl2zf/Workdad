import { useNavigate } from 'react-router-dom'
import { ShieldX } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { homePathForRole } from '../data/modules.js'

// صفحة "غير مصرح لك بالوصول" (القسم 5).
// يصلها المستخدم عند محاولة فتح مسار خارج صلاحياته، وتُسجَّل المحاولة تلقائيًا.
export default function Unauthorized() {
  const { currentUser } = useApp()
  const navigate = useNavigate()

  const backPath = currentUser ? homePathForRole(currentUser.role) : '/login'

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base px-4 text-center">
      <ShieldX className="mb-4 h-16 w-16 text-danger" />
      <h1 className="mb-2 font-heading text-2xl font-bold text-text-primary">
        غير مصرح لك بالوصول
      </h1>
      <p className="mb-6 max-w-md text-sm text-text-secondary">
        لا تملك صلاحية فتح هذه الشاشة. تم تسجيل هذه المحاولة في سجل العمليات.
      </p>
      <button
        type="button"
        onClick={() => navigate(backPath, { replace: true })}
        className="rounded-lg bg-accent px-5 py-2.5 font-heading font-bold text-[#0B1626] transition-opacity duration-150 hover:opacity-90"
      >
        العودة إلى لوحتي
      </button>
    </div>
  )
}
