import { useState } from 'react';
import { VOLUME_UNITS, LENGTH_UNITS, WEIGHT_UNITS } from '../utils/calculations.js';

const CATEGORIES = {
  volume: { label: 'حجم', units: VOLUME_UNITS, baseKey: 'toL', baseUnit: 'لتر' },
  length: { label: 'طول', units: LENGTH_UNITS, baseKey: 'toCm', baseUnit: 'سم' },
  weight: { label: 'وزن', units: WEIGHT_UNITS, baseKey: 'toKg', baseUnit: 'كغ' },
};

export default function UnitConverter() {
  const [cat, setCat] = useState('volume');
  const [from, setFrom] = useState('');
  const [fromUnit, setFromUnit] = useState('liter');
  const [toUnit, setToUnit] = useState('m3');

  const { units, baseKey } = CATEGORIES[cat];
  const unitEntries = Object.entries(units);

  const convert = () => {
    const val = parseFloat(from);
    if (isNaN(val)) return null;
    const base = val * (units[fromUnit]?.[baseKey] || 1);
    return base / (units[toUnit]?.[baseKey] || 1);
  };

  const fmt = n => n == null ? '—' : Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 6 });
  const result = convert();

  const handleCatChange = (newCat) => {
    setCat(newCat);
    const entries = Object.keys(CATEGORIES[newCat].units);
    setFromUnit(entries[0]);
    setToUnit(entries[1] || entries[0]);
    setFrom('');
  };

  return (
    <div className="page-container">
      <h2 style={{ margin: '0 0 16px', fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>محول الوحدات</h2>

      {/* Category */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {Object.entries(CATEGORIES).map(([k, { label }]) => (
          <button
            key={k}
            onClick={() => handleCatChange(k)}
            style={{
              flex: 1, height: 48, borderRadius: 10, border: 'none',
              background: cat === k ? '#3b82f6' : '#1e293b',
              color: cat === k ? '#fff' : '#64748b',
              fontWeight: cat === k ? 700 : 400, fontSize: 16, cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>القيمة</label>
        <input
          type="number"
          value={from}
          onChange={e => setFrom(e.target.value)}
          placeholder="0"
          style={{
            width: '100%', height: 64, background: '#0f172a', border: '1.5px solid #334155',
            borderRadius: 8, color: '#f1f5f9', fontSize: 28, padding: '0 14px',
            outline: 'none', textAlign: 'center', direction: 'ltr',
          }}
        />

        {/* From/To unit selectors */}
        <div style={{ display: 'flex', gap: 12, marginTop: 12, alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>من</div>
            <select
              value={fromUnit}
              onChange={e => setFromUnit(e.target.value)}
              style={{ width: '100%', height: 48, background: '#0f172a', border: '1.5px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 16, padding: '0 8px', direction: 'rtl' }}
            >
              {unitEntries.map(([k, { label }]) => <option key={k} value={k}>{label}</option>)}
            </select>
          </div>
          <div style={{ color: '#334155', fontSize: 24, fontWeight: 700, marginTop: 16 }}>→</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>إلى</div>
            <select
              value={toUnit}
              onChange={e => setToUnit(e.target.value)}
              style={{ width: '100%', height: 48, background: '#0f172a', border: '1.5px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 16, padding: '0 8px', direction: 'rtl' }}
            >
              {unitEntries.map(([k, { label }]) => <option key={k} value={k}>{label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Result */}
      {result != null && from !== '' && (
        <div style={{ background: '#1d4ed8', borderRadius: 14, padding: 20, textAlign: 'center' }}>
          <div style={{ color: '#bfdbfe', fontSize: 14, marginBottom: 6 }}>النتيجة</div>
          <div style={{ color: '#fff', fontSize: 36, fontWeight: 800 }}>{fmt(result)}</div>
          <div style={{ color: '#93c5fd', fontSize: 16 }}>{units[toUnit]?.label}</div>
        </div>
      )}

      {/* Quick reference table */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginTop: 16 }}>
        <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>جدول مرجعي</div>
        {unitEntries.map(([k, { label, [baseKey]: factor }]) => {
          const val = parseFloat(from) || 1;
          const fromFactor = units[fromUnit]?.[baseKey] || 1;
          const base = val * fromFactor;
          const converted = base / factor;
          return (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #0f172a' }}>
              <span style={{ color: '#94a3b8', fontSize: 14 }}>{label}</span>
              <span style={{ color: k === toUnit ? '#3b82f6' : '#f1f5f9', fontWeight: k === toUnit ? 700 : 400, fontSize: 16 }}>
                {fmt(converted)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
