import { ROLES } from './users.js'
import {
  LayoutDashboard,
  Ship,
  Truck,
  Fuel,
  Car,
  ShieldAlert,
} from 'lucide-react'

// تعريف وحدات المنظومة ومساراتها والأدوار المسموح لها بالدخول.
// المدير العام (admin) مسموح له بكل الوحدات. بقية الأدوار: وحدتها فقط.
//
// path      : المسار الأساسي للوحدة (React Router).
// label     : الاسم المعروض في القائمة الجانبية.
// icon      : أيقونة lucide-react.
// roles     : الأدوار المسموح لها بالوصول.
// homeRole  : الدور الذي تُعدّ هذه الوحدة لوحته الرئيسية (لإعادة التوجيه بعد الدخول).
export const MODULES = [
  {
    key: 'admin',
    path: '/admin',
    label: 'لوحة المدير العام',
    icon: LayoutDashboard,
    roles: [ROLES.ADMIN],
    homeRole: ROLES.ADMIN,
  },
  {
    key: 'vessels',
    path: '/vessels',
    label: 'منظومة إدخال الوقود',
    icon: Ship,
    roles: [ROLES.ADMIN, ROLES.VESSELS],
    homeRole: ROLES.VESSELS,
  },
  {
    key: 'distribution',
    path: '/distribution',
    label: 'منظومة التوزيع',
    icon: Truck,
    roles: [ROLES.ADMIN, ROLES.DIST],
    homeRole: ROLES.DIST,
  },
  {
    key: 'station',
    path: '/station',
    label: 'منظومة المحطة',
    icon: Fuel,
    roles: [ROLES.ADMIN, ROLES.STATION],
    homeRole: ROLES.STATION,
  },
  {
    key: 'traffic',
    path: '/traffic',
    label: 'منظومة المرور',
    icon: Car,
    roles: [ROLES.ADMIN, ROLES.TRAFFIC],
    homeRole: ROLES.TRAFFIC,
  },
  {
    key: 'oversight',
    path: '/oversight',
    label: 'منظومة الرقابة والتحليل',
    icon: ShieldAlert,
    roles: [ROLES.ADMIN, ROLES.OVERSIGHT],
    homeRole: ROLES.OVERSIGHT,
  },
]

// المسار الرئيسي لكل دور بعد تسجيل الدخول.
export function homePathForRole(role) {
  const mod = MODULES.find((m) => m.homeRole === role)
  return mod ? mod.path : '/login'
}

// هل يملك الدور صلاحية الوصول للوحدة صاحبة هذا المسار؟
export function canAccessPath(role, pathname) {
  const mod = MODULES.find((m) => pathname.startsWith(m.path))
  if (!mod) return true // مسارات عامة (خارج الوحدات المحمية)
  return mod.roles.includes(role)
}

// الوحدات الظاهرة في القائمة الجانبية لهذا الدور.
export function modulesForRole(role) {
  return MODULES.filter((m) => m.roles.includes(role))
}
