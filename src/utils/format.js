// تنسيق الأرقام والتواريخ بالعربية.
// (المرحلة 1: دوال أساسية — يُوسَّع لاحقًا حسب الحاجة.)

const numberFormatter = new Intl.NumberFormat('ar-LY')

// تنسيق رقم بفواصل الآلاف العربية.
export function formatNumber(value) {
  if (value == null || Number.isNaN(Number(value))) return '—'
  return numberFormatter.format(Number(value))
}

// تنسيق كمية باللتر.
export function formatLiters(value) {
  return `${formatNumber(value)} لتر`
}

// تنسيق تاريخ/وقت بصيغة عربية مقروءة.
export function formatDateTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString('ar-LY', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}
