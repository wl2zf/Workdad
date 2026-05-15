import { useState, useEffect } from 'react';
import { Plus, Droplets } from 'lucide-react';
import TankCard from '../components/TankCard.jsx';
import { getAllTanksWithStatus } from '../utils/tankManager.js';

export default function Dashboard({ onNavigate, onSelectTank }) {
  const [tanks, setTanks] = useState([]);

  useEffect(() => {
    setTanks(getAllTanksWithStatus());
  }, []);

  const totalL = tanks.reduce((s, t) => s + (t.currentVolume || 0), 0);
  const totalCapacity = tanks.reduce((s, t) => s + (t.totalVolume || 0), 0);
  const fmt = n => Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 0 });

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: '#f1f5f9' }}>
              الفنية كالكوليتر
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>
              نظام إدارة خزانات الزيوت
            </p>
          </div>
          <Droplets size={32} color="#3b82f6" />
        </div>
      </div>

      {/* Summary Card */}
      {tanks.length > 0 && (
        <div style={{
          background: 'linear-gradient(135deg, #1d4ed8 0%, #1e293b 100%)',
          borderRadius: 14, padding: 16, marginBottom: 20,
          display: 'flex', gap: 16,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>إجمالي المخزون</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{fmt(totalL)}</div>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>لتر</div>
          </div>
          <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>إجمالي الطاقة</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{fmt(totalCapacity)}</div>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>لتر</div>
          </div>
          <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>عدد الخزانات</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{tanks.length}</div>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>خزان</div>
          </div>
        </div>
      )}

      {/* Tank List */}
      {tanks.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '60px 20px',
          color: '#475569',
        }}>
          <Droplets size={64} color="#1e293b" style={{ marginBottom: 16 }} />
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>لا يوجد خزانات بعد</div>
          <div style={{ fontSize: 14, marginBottom: 24 }}>أضف خزانك الأول للبدء</div>
          <button
            onClick={() => onNavigate('tanks')}
            style={btnStyle('#3b82f6')}
          >
            + إضافة خزان
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>الخزانات</span>
            <button
              onClick={() => onNavigate('tanks')}
              style={{
                background: '#1e293b', border: '1px solid #334155',
                color: '#3b82f6', borderRadius: 8, padding: '6px 14px',
                fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              <Plus size={14} /> إدارة
            </button>
          </div>
          {tanks.map(tank => (
            <TankCard
              key={tank.id}
              tank={tank}
              onClick={() => onSelectTank(tank.id)}
            />
          ))}
        </>
      )}
    </div>
  );
}

const btnStyle = (bg) => ({
  backgroundColor: bg,
  color: '#fff',
  border: 'none',
  borderRadius: 10,
  padding: '14px 28px',
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
});
