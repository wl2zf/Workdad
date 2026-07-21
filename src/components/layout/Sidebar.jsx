import { NavLink } from 'react-router-dom'
import { Flame } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { modulesForRole } from '../../data/modules.js'

// القائمة الجانبية (يمين الشاشة — RTL).
// تعرض فقط الوحدات المسموح بها لدور المستخدم الحالي (القسم 5).
export default function Sidebar() {
  const { currentUser } = useApp()
  if (!currentUser) return null

  const modules = modulesForRole(currentUser.role)

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-l border-surface-border bg-surface">
      <div className="flex items-center gap-2 border-b border-surface-border px-5 py-5">
        <Flame className="h-6 w-6 text-accent" />
        <div className="leading-tight">
          <div className="font-heading text-base font-bold text-text-primary">
            منظومة الوقود الذكية
          </div>
          <div className="text-xs text-text-secondary">من الباخرة… إلى المضخة</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {modules.map((mod) => {
          const Icon = mod.icon
          return (
            <NavLink
              key={mod.key}
              to={mod.path}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150',
                  isActive
                    ? 'bg-accent/15 text-accent'
                    : 'text-text-secondary hover:bg-base hover:text-text-primary',
                ].join(' ')
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span>{mod.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-surface-border px-5 py-3 text-xs text-text-secondary">
        نموذج تفاعلي — بيانات وهمية
      </div>
    </aside>
  )
}
