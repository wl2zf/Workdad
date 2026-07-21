import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

// الهيكل العام للصفحات المحمية: قائمة جانبية + شريط علوي + منطقة المحتوى.
export default function PageShell({ title, children }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-base">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={title} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
