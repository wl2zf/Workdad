// أداة تسجيل العمليات (سجل العمليات — Audit Log).
// تُنشئ إدخالًا موحّدًا لكل عملية في المنظومة. يُخزَّن في حالة React فقط.
//
// ملاحظة (المرحلة 1): الواجهة الكاملة لسجل العمليات تُبنى في مرحلة لاحقة،
// لكن البنية التحتية للتسجيل جاهزة هنا لتغذية "محاولة وصول غير مصرح".

let seq = 0

export function createAuditEntry({ user, role, action, details = '' }) {
  seq += 1
  return {
    id: `log-${Date.now()}-${seq}`,
    timestamp: new Date().toISOString(),
    user: user || 'غير معروف',
    role: role || '—',
    action,
    details,
  }
}
