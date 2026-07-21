import { Construction } from 'lucide-react'

// عنصر مؤقت لشاشات الأدوار في المرحلة 1 (الهيكل والراوتر).
// المحتوى الفعلي لكل منظومة يُبنى في المراحل اللاحقة (القسم 12).
export default function PlaceholderPage({ title, description }) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-surface-border bg-surface/40 p-10 text-center">
      <Construction className="mb-4 h-12 w-12 text-accent/70" />
      <h2 className="mb-2 font-heading text-xl font-bold text-text-primary">
        {title}
      </h2>
      <p className="max-w-md text-sm text-text-secondary">
        {description || 'هذه الشاشة قيد الإنشاء — تُبنى في المرحلة القادمة.'}
      </p>
    </div>
  )
}
