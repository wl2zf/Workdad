// الحسابات المحضّرة مسبقًا (القسم 5).
// تسجيل الدخول شكلي فقط — لا مصادقة حقيقية ولا تخزين خارجي.
//
// الصلاحيات المتاحة: 'view' قراءة | 'create' إدخال | 'edit' تعديل | 'admin' إدارة كاملة.

export const PERMISSIONS = {
  VIEW: 'view',
  CREATE: 'create',
  EDIT: 'edit',
  ADMIN: 'admin',
}

// الأدوار في المنظومة. لكل دور "وحدته" (module) التي يراها في القائمة الجانبية.
export const ROLES = {
  ADMIN: 'admin',
  VESSELS: 'vessels',
  DIST: 'dist',
  STATION: 'station',
  TRAFFIC: 'traffic',
  OVERSIGHT: 'oversight',
}

export const initialUsers = [
  {
    id: 'u-admin',
    name: 'المدير العام',
    username: 'admin',
    password: 'Admin@2026',
    role: ROLES.ADMIN,
    permissions: [PERMISSIONS.VIEW, PERMISSIONS.CREATE, PERMISSIONS.EDIT, PERMISSIONS.ADMIN],
    lastLogin: null,
  },
  {
    id: 'u-vessels',
    name: 'موظف إدخال الوقود (البواخر)',
    username: 'vessels',
    password: 'Vessels@2026',
    role: ROLES.VESSELS,
    permissions: [PERMISSIONS.VIEW, PERMISSIONS.CREATE],
    lastLogin: null,
  },
  {
    id: 'u-dist',
    name: 'موظف التوزيع',
    username: 'dist',
    password: 'Dist@2026',
    role: ROLES.DIST,
    permissions: [PERMISSIONS.VIEW, PERMISSIONS.CREATE, PERMISSIONS.EDIT],
    lastLogin: null,
  },
  {
    id: 'u-station1',
    name: 'موظف محطة النور — بنغازي',
    username: 'station1',
    password: 'Station@2026',
    role: ROLES.STATION,
    permissions: [PERMISSIONS.VIEW, PERMISSIONS.CREATE],
    stationId: 'st-noor',
    lastLogin: null,
  },
  {
    id: 'u-traffic',
    name: 'موظف المرور',
    username: 'traffic',
    password: 'Traffic@2026',
    role: ROLES.TRAFFIC,
    permissions: [PERMISSIONS.VIEW, PERMISSIONS.CREATE, PERMISSIONS.EDIT],
    lastLogin: null,
  },
  {
    id: 'u-oversight',
    name: 'محلل الرقابة',
    username: 'oversight',
    password: 'Oversight@2026',
    role: ROLES.OVERSIGHT,
    permissions: [PERMISSIONS.VIEW], // قراءة فقط
    lastLogin: null,
  },
]
