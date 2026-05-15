import { LayoutDashboard, Database, Calculator, RefreshCw, History, FlaskConical } from 'lucide-react';

const tabs = [
  { id: 'dashboard',  label: 'لوحة',    Icon: LayoutDashboard },
  { id: 'tanks',      label: 'خزانات',  Icon: Database },
  { id: 'calculator', label: 'حاسبة',   Icon: Calculator },
  { id: 'density',    label: 'كثافة',   Icon: FlaskConical },
  { id: 'converter',  label: 'وحدات',   Icon: RefreshCw },
  { id: 'history',    label: 'سجل',     Icon: History },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 68,
        backgroundColor: '#1e293b',
        borderTop: '1px solid #334155',
        display: 'flex',
        zIndex: 50,
      }}
    >
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? '#3b82f6' : '#64748b',
              padding: '6px 0',
              position: 'relative',
              transition: 'color 0.15s',
            }}
          >
            {isActive && (
              <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: 32, height: 2,
                backgroundColor: '#3b82f6', borderRadius: '0 0 4px 4px',
              }} />
            )}
            <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
            <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 400 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
