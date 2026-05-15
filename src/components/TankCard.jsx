import FillBar from './FillBar.jsx';
import { TANK_TYPE_LABELS } from '../utils/calculations.js';
import { ChevronLeft } from 'lucide-react';

export default function TankCard({ tank, onClick }) {
  const { name, oilType, type, totalVolume, currentVolume } = tank;
  const free = Math.max(0, totalVolume - currentVolume);
  const pct = totalVolume > 0 ? (currentVolume / totalVolume) * 100 : 0;
  const fmt = n => Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 0 });

  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: '#1e293b',
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        cursor: 'pointer',
        border: '1px solid #334155',
        transition: 'border-color 0.15s',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>{name}</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
            {TANK_TYPE_LABELS[type] || type}{oilType ? ` · ${oilType}` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            fontSize: 22, fontWeight: 800,
            color: pct >= 70 ? '#22c55e' : pct >= 30 ? '#eab308' : '#ef4444',
          }}>{fmt(pct)}%</span>
          <ChevronLeft size={18} color="#475569" />
        </div>
      </div>

      <FillBar percent={pct} height={10} />

      <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: '#64748b' }}>الحالي</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#3b82f6' }}>{fmt(currentVolume)} <span style={{ fontSize: 11 }}>لتر</span></div>
        </div>
        <div style={{ width: 1, backgroundColor: '#334155' }} />
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: '#64748b' }}>الفراغ</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#f59e0b' }}>{fmt(free)} <span style={{ fontSize: 11 }}>لتر</span></div>
        </div>
        <div style={{ width: 1, backgroundColor: '#334155' }} />
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: '#64748b' }}>الكلي</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#94a3b8' }}>{fmt(totalVolume)} <span style={{ fontSize: 11 }}>لتر</span></div>
        </div>
      </div>
    </div>
  );
}
