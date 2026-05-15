import { useState } from 'react';
import InputField from '../components/InputField.jsx';
import { OIL_DATABASE, OIL_CATEGORIES } from '../utils/oilDatabase.js';

export default function DensityCalc() {
  const [selectedOil, setSelectedOil] = useState('');
  const [density, setDensity] = useState('');
  const [volume, setVolume] = useState('');
  const [weight, setWeight] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const dens = parseFloat(density) || 0;
  const vol = parseFloat(volume) || 0;
  const wt = parseFloat(weight) || 0;

  const calcWeight = () => dens > 0 && vol > 0 ? (vol * dens).toFixed(2) : null;
  const calcVolume = () => dens > 0 && wt > 0 ? (wt / dens).toFixed(2) : null;
  const calcDensity = () => vol > 0 && wt > 0 ? (wt / vol).toFixed(4) : null;

  const filteredOils = filterCat ? OIL_DATABASE.filter(o => o.category === filterCat) : OIL_DATABASE;

  const fmt = n => n == null ? '—' : Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 2 });

  return (
    <div className="page-container">
      <h2 style={{ margin: '0 0 16px', fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>الكثافة والوزن</h2>

      {/* Oil Selector */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>قاعدة بيانات الزيوت</div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 12, paddingBottom: 4 }}>
          {['الكل', ...OIL_CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat === 'الكل' ? '' : cat)}
              style={{
                flexShrink: 0, padding: '6px 14px', borderRadius: 20, border: 'none',
                background: (filterCat === cat || (cat === 'الكل' && !filterCat)) ? '#3b82f6' : '#0f172a',
                color: (filterCat === cat || (cat === 'الكل' && !filterCat)) ? '#fff' : '#94a3b8',
                fontSize: 13, cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {filteredOils.map(oil => (
            <button
              key={oil.id}
              onClick={() => {
                setSelectedOil(oil.name);
                setDensity(oil.density.toString());
              }}
              style={{
                padding: '10px 12px', borderRadius: 8, textAlign: 'right',
                border: `2px solid ${selectedOil === oil.name ? '#3b82f6' : '#334155'}`,
                background: selectedOil === oil.name ? 'rgba(59,130,246,0.15)' : '#0f172a',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 13, color: selectedOil === oil.name ? '#3b82f6' : '#f1f5f9', fontWeight: 600 }}>{oil.name}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{oil.density} كغ/لتر</div>
            </button>
          ))}
        </div>
      </div>

      {/* Calculator */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>حاسبة الكثافة والوزن</div>
        <InputField label="الكثافة (كغ/لتر)" value={density} onChange={setDensity} unit="كغ/لتر" placeholder="0.875" />
        <InputField label="الحجم (لتر)" value={volume} onChange={setVolume} unit="لتر" />
        <InputField label="الوزن (كغ)" value={weight} onChange={setWeight} unit="كغ" />
      </div>

      {/* Results */}
      <div style={{ background: '#0f172a', borderRadius: 12, padding: 16 }}>
        <ResultRow label="الوزن من الحجم" value={calcWeight() ? `${fmt(calcWeight())} كغ` : '—'} note="= حجم × كثافة" highlight />
        <ResultRow label="الوزن بالطن" value={calcWeight() ? `${fmt(calcWeight() / 1000)} طن` : '—'} />
        <ResultRow label="الحجم من الوزن" value={calcVolume() ? `${fmt(calcVolume())} لتر` : '—'} note="= وزن ÷ كثافة" highlight />
        {vol > 0 && wt > 0 && <ResultRow label="الكثافة المحسوبة" value={calcDensity() ? `${calcDensity()} كغ/لتر` : '—'} />}
      </div>
    </div>
  );
}

function ResultRow({ label, value, note, highlight }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 0', borderBottom: '1px solid #1e293b',
    }}>
      <div>
        <div style={{ color: '#94a3b8', fontSize: 14 }}>{label}</div>
        {note && <div style={{ color: '#475569', fontSize: 11 }}>{note}</div>}
      </div>
      <div style={{ color: highlight ? '#3b82f6' : '#f1f5f9', fontSize: 22, fontWeight: 800 }}>{value}</div>
    </div>
  );
}
