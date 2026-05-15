import { useState, useEffect } from 'react';
import InputField from '../components/InputField.jsx';
import ResultPanel from '../components/ResultPanel.jsx';
import { TANK_TYPES, TANK_TYPE_LABELS, calcTotalVolume, calcVolumeAtHeight } from '../utils/calculations.js';
import { OIL_DATABASE } from '../utils/oilDatabase.js';

const defaultDims = { radius: '', height: '', length: '', width: '', side: '' };

const DIM_UNITS = [
  { id: 'cm',   label: 'سم',   toCm: 1 },
  { id: 'm',    label: 'م',    toCm: 100 },
  { id: 'inch', label: 'إنش',  toCm: 2.54 },
  { id: 'ft',   label: 'قدم',  toCm: 30.48 },
];

export default function Calculator() {
  const [mode, setMode] = useState('full');
  const [type, setType] = useState(TANK_TYPES.VERTICAL_CYLINDER);
  const [dims, setDims] = useState(defaultDims);
  const [dimUnit, setDimUnit] = useState('cm');
  const [liquidH, setLiquidH] = useState('');
  const [oilType, setOilType] = useState('');
  const [density, setDensity] = useState('');
  const [results, setResults] = useState(null);

  const setDim = (k, v) => setDims(d => ({ ...d, [k]: v }));

  const toCm = (val) => {
    const n = parseFloat(val);
    if (isNaN(n)) return 0;
    const factor = DIM_UNITS.find(u => u.id === dimUnit)?.toCm || 1;
    return n * factor;
  };

  const parseDims = () => {
    const d = {};
    Object.entries(dims).forEach(([k, v]) => { if (v !== '') d[k] = toCm(v); });
    return d;
  };

  const calculate = () => {
    const d = parseDims();
    const totalVolume = calcTotalVolume(type, d);
    let currentVolume = totalVolume;
    const lh = toCm(liquidH);

    if (mode === 'dipstick' && liquidH !== '' && lh >= 0) {
      currentVolume = calcVolumeAtHeight(type, d, lh);
    }

    const oil = OIL_DATABASE.find(o => o.name === oilType);
    const dens = density ? parseFloat(density) : (oil?.density || null);
    const weight = dens ? +(currentVolume * dens).toFixed(1) : null;
    const fillPercent = totalVolume > 0 ? (currentVolume / totalVolume) * 100 : 0;

    setResults({
      totalVolume: +totalVolume.toFixed(1),
      currentVolume: +currentVolume.toFixed(1),
      freeVolume: +(totalVolume - currentVolume).toFixed(1),
      fillPercent: +fillPercent.toFixed(1),
      weight,
      density: dens,
    });
  };

  useEffect(() => {
    const d = parseDims();
    const hasDims = Object.values(d).some(v => v > 0);
    if (hasDims) calculate();
    else setResults(null);
  }, [type, dims, dimUnit, liquidH, oilType, density, mode]);

  const tankTypes = Object.entries(TANK_TYPE_LABELS).filter(([k]) => k !== 'irregular');
  const currentUnit = DIM_UNITS.find(u => u.id === dimUnit)?.label || 'سم';

  return (
    <div className="page-container">
      <h2 style={{ margin: '0 0 16px', fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>حاسبة الخزانات</h2>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', background: '#1e293b', borderRadius: 10, padding: 4, marginBottom: 16 }}>
        {[['full', 'سعة كاملة'], ['dipstick', 'قياس العصا']].map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1, height: 42, border: 'none', borderRadius: 8,
              background: mode === m ? '#3b82f6' : 'transparent',
              color: mode === m ? '#fff' : '#64748b',
              fontWeight: mode === m ? 700 : 400, fontSize: 15, cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tank Type */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>نوع الخزان</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {tankTypes.map(([k, label]) => (
            <button
              key={k}
              onClick={() => setType(k)}
              style={{
                height: 48, borderRadius: 8,
                border: `2px solid ${type === k ? '#3b82f6' : '#334155'}`,
                background: type === k ? 'rgba(59,130,246,0.15)' : '#1e293b',
                color: type === k ? '#3b82f6' : '#94a3b8',
                fontWeight: type === k ? 700 : 400, fontSize: 14, cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Dimensions */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 12 }}>
        {/* Unit selector */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600 }}>الأبعاد</div>
          <div style={{ display: 'flex', background: '#0f172a', borderRadius: 8, padding: 3, gap: 2 }}>
            {DIM_UNITS.map(u => (
              <button
                key={u.id}
                onClick={() => setDimUnit(u.id)}
                style={{
                  padding: '4px 10px', border: 'none', borderRadius: 6,
                  background: dimUnit === u.id ? '#3b82f6' : 'transparent',
                  color: dimUnit === u.id ? '#fff' : '#64748b',
                  fontSize: 12, fontWeight: dimUnit === u.id ? 700 : 400, cursor: 'pointer',
                }}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {type === TANK_TYPES.VERTICAL_CYLINDER && <>
          <InputField label="نصف القطر" value={dims.radius} onChange={v => setDim('radius', v)} unit={currentUnit} />
          <InputField label="الارتفاع الكلي" value={dims.height} onChange={v => setDim('height', v)} unit={currentUnit} />
        </>}
        {type === TANK_TYPES.HORIZONTAL_CYLINDER && <>
          <InputField label="نصف القطر" value={dims.radius} onChange={v => setDim('radius', v)} unit={currentUnit} />
          <InputField label="الطول" value={dims.length} onChange={v => setDim('length', v)} unit={currentUnit} />
        </>}
        {type === TANK_TYPES.SQUARE && <>
          <InputField label="الضلع" value={dims.side} onChange={v => setDim('side', v)} unit={currentUnit} />
          <InputField label="الارتفاع" value={dims.height} onChange={v => setDim('height', v)} unit={currentUnit} />
        </>}
        {type === TANK_TYPES.RECTANGULAR && <>
          <InputField label="الطول" value={dims.length} onChange={v => setDim('length', v)} unit={currentUnit} />
          <InputField label="العرض" value={dims.width} onChange={v => setDim('width', v)} unit={currentUnit} />
          <InputField label="الارتفاع" value={dims.height} onChange={v => setDim('height', v)} unit={currentUnit} />
        </>}

        {mode === 'dipstick' && (
          <InputField label="ارتفاع السائل الحالي" value={liquidH} onChange={setLiquidH} unit={currentUnit} />
        )}
      </div>

      {/* Oil */}
      <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>نوع الزيت (اختياري)</div>
        <div style={{ marginBottom: 10 }}>
          <select
            value={oilType}
            onChange={e => {
              setOilType(e.target.value);
              const oil = OIL_DATABASE.find(o => o.name === e.target.value);
              if (oil) setDensity(oil.density.toString());
              else setDensity('');
            }}
            style={{ width: '100%', height: 52, background: '#0f172a', border: '1.5px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 16, padding: '0 12px', direction: 'rtl' }}
          >
            <option value="">-- اختياري --</option>
            {OIL_DATABASE.map(o => <option key={o.id} value={o.name}>{o.name}</option>)}
          </select>
        </div>
        <InputField label="أو أدخل الكثافة يدوياً" value={density} onChange={setDensity} unit="كغ/لتر" placeholder="0.875" />
      </div>

      {/* Results */}
      {results && <ResultPanel results={results} />}
    </div>
  );
}
