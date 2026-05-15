import { useState, useEffect } from 'react';
import { Plus, X, Trash2 } from 'lucide-react';
import InputField from '../components/InputField.jsx';
import TankCard from '../components/TankCard.jsx';
import { getAllTanksWithStatus, registerTank } from '../utils/tankManager.js';
import { TANK_TYPES, TANK_TYPE_LABELS } from '../utils/calculations.js';
import { OIL_DATABASE } from '../utils/oilDatabase.js';

const defaultDims = { radius: '', height: '', length: '', width: '', side: '' };

function CalibrationTableEditor({ rows, onChange }) {
  const addRow = () => onChange([...rows, { height: '', volume: '' }]);
  const removeRow = (i) => onChange(rows.filter((_, idx) => idx !== i));
  const updateRow = (i, field, val) => {
    const next = rows.map((r, idx) => idx === i ? { ...r, [field]: val } : r);
    onChange(next);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600 }}>جدول المعايرة (ارتفاع → حجم)</span>
        <button
          onClick={addRow}
          style={{ background: '#3b82f6', border: 'none', borderRadius: 6, color: '#fff', padding: '4px 10px', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
        >
          <Plus size={12} /> إضافة صف
        </button>
      </div>
      {rows.length === 0 && (
        <div style={{ textAlign: 'center', color: '#475569', fontSize: 13, padding: '12px 0' }}>أضف صفوف الارتفاع والحجم</div>
      )}
      {rows.length > 0 && (
        <div style={{ background: '#0f172a', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 36px', gap: 1, background: '#334155' }}>
            <div style={{ background: '#1e293b', padding: '6px 10px', fontSize: 11, color: '#64748b', textAlign: 'center' }}>الارتفاع (سم)</div>
            <div style={{ background: '#1e293b', padding: '6px 10px', fontSize: 11, color: '#64748b', textAlign: 'center' }}>الحجم (لتر)</div>
            <div style={{ background: '#1e293b' }} />
          </div>
          {rows.map((row, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 36px', gap: 1, background: '#334155' }}>
              <input
                type="number" value={row.height} placeholder="0"
                onChange={e => updateRow(i, 'height', e.target.value)}
                style={{ background: '#0f172a', border: 'none', color: '#f1f5f9', fontSize: 15, padding: '8px 10px', textAlign: 'center', outline: 'none' }}
              />
              <input
                type="number" value={row.volume} placeholder="0"
                onChange={e => updateRow(i, 'volume', e.target.value)}
                style={{ background: '#0f172a', border: 'none', color: '#f1f5f9', fontSize: 15, padding: '8px 10px', textAlign: 'center', outline: 'none' }}
              />
              <button onClick={() => removeRow(i)} style={{ background: '#0f172a', border: 'none', cursor: 'pointer', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SavedTanks({ onSelectTank, editTank, clearEditTank }) {
  const [tanks, setTanks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState(TANK_TYPES.VERTICAL_CYLINDER);
  const [dims, setDims] = useState(defaultDims);
  const [calibrationRows, setCalibrationRows] = useState([]);
  const [oilType, setOilType] = useState('');
  const [density, setDensity] = useState('');
  const [initVolume, setInitVolume] = useState('');
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = () => setTanks(getAllTanksWithStatus());

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (editTank) {
      setName(editTank.name || '');
      setType(editTank.type || TANK_TYPES.VERTICAL_CYLINDER);
      setDims({ ...defaultDims, ...(editTank.dimensions || {}) });
      setCalibrationRows((editTank.calibrationTable || []).map(r => ({ height: String(r.height), volume: String(r.volume) })));
      setOilType(editTank.oilType || '');
      setDensity(editTank.density != null ? String(editTank.density) : '');
      setInitVolume(editTank.currentVolume != null ? String(editTank.currentVolume) : '');
      setEditId(editTank.id);
      setEditMode(true);
      setShowForm(true);
      setError('');
    }
  }, [editTank]);

  const setDim = (k, v) => setDims(d => ({ ...d, [k]: v }));

  const handleSave = () => {
    setError('');
    if (!name.trim()) { setError('أدخل اسم الخزان'); return; }

    if (type === TANK_TYPES.IRREGULAR && calibrationRows.length < 2) {
      setError('يجب إضافة صفين على الأقل في جدول المعايرة');
      return;
    }

    const d = {};
    Object.entries(dims).forEach(([k, v]) => { if (v !== '') d[k] = parseFloat(v) || 0; });

    const calibrationTable = type === TANK_TYPES.IRREGULAR
      ? calibrationRows
          .map(r => ({ height: parseFloat(r.height), volume: parseFloat(r.volume) }))
          .filter(r => !isNaN(r.height) && !isNaN(r.volume))
          .sort((a, b) => a.height - b.height)
      : undefined;

    const oil = OIL_DATABASE.find(o => o.name === oilType);
    const data = {
      id: editId || undefined,
      name: name.trim(),
      type,
      dimensions: type !== TANK_TYPES.IRREGULAR ? d : undefined,
      calibrationTable,
      oilType: oilType || '',
      density: density ? parseFloat(density) : (oil?.density || null),
      currentVolume: editMode && editId ? undefined : (parseFloat(initVolume) || 0),
    };

    try {
      if (editMode && editId) {
        const existing = getAllTanksWithStatus().find(t => t.id === editId);
        if (existing) data.currentVolume = existing.currentVolume;
      }
      registerTank(data);
      resetForm();
      load();
      if (clearEditTank) clearEditTank();
    } catch (e) { setError(e.message); }
  };

  const resetForm = () => {
    setShowForm(false); setEditMode(false); setEditId(null);
    setName(''); setType(TANK_TYPES.VERTICAL_CYLINDER);
    setDims(defaultDims); setCalibrationRows([]); setOilType(''); setDensity(''); setInitVolume('');
    setError('');
    if (clearEditTank) clearEditTank();
  };

  const tankTypeEntries = Object.entries(TANK_TYPE_LABELS);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>إدارة الخزانات</h2>
        <button
          onClick={() => { setShowForm(s => !s); setEditMode(false); setEditId(null); setError(''); }}
          style={{
            background: '#3b82f6', border: 'none', borderRadius: 10,
            color: '#fff', padding: '10px 16px', fontSize: 15, fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <Plus size={18} /> خزان جديد
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div style={{ background: '#1e293b', borderRadius: 14, padding: 16, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 17, color: '#f1f5f9' }}>{editMode ? 'تعديل الخزان' : 'خزان جديد'}</span>
            <button onClick={resetForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
              <X size={22} />
            </button>
          </div>

          <InputField label="اسم الخزان" value={name} onChange={setName} placeholder="مثال: خزان A" />

          {/* Tank Type */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>نوع الخزان</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {tankTypeEntries.map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setType(k)}
                  style={{
                    height: 48, borderRadius: 8, border: `2px solid ${type === k ? '#3b82f6' : '#334155'}`,
                    background: type === k ? 'rgba(59,130,246,0.15)' : '#0f172a',
                    color: type === k ? '#3b82f6' : '#94a3b8',
                    fontWeight: type === k ? 700 : 400, fontSize: 14, cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions or Calibration Table */}
          {type !== TANK_TYPES.IRREGULAR && (
            <>
              <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8, fontWeight: 600 }}>الأبعاد (سم)</div>
              {type === TANK_TYPES.VERTICAL_CYLINDER && <>
                <InputField label="نصف القطر" value={dims.radius} onChange={v => setDim('radius', v)} unit="سم" />
                <InputField label="الارتفاع الكلي" value={dims.height} onChange={v => setDim('height', v)} unit="سم" />
              </>}
              {type === TANK_TYPES.HORIZONTAL_CYLINDER && <>
                <InputField label="نصف القطر" value={dims.radius} onChange={v => setDim('radius', v)} unit="سم" />
                <InputField label="الطول" value={dims.length} onChange={v => setDim('length', v)} unit="سم" />
              </>}
              {type === TANK_TYPES.SQUARE && <>
                <InputField label="الضلع" value={dims.side} onChange={v => setDim('side', v)} unit="سم" />
                <InputField label="الارتفاع" value={dims.height} onChange={v => setDim('height', v)} unit="سم" />
              </>}
              {type === TANK_TYPES.RECTANGULAR && <>
                <InputField label="الطول" value={dims.length} onChange={v => setDim('length', v)} unit="سم" />
                <InputField label="العرض" value={dims.width} onChange={v => setDim('width', v)} unit="سم" />
                <InputField label="الارتفاع" value={dims.height} onChange={v => setDim('height', v)} unit="سم" />
              </>}
            </>
          )}

          {type === TANK_TYPES.IRREGULAR && (
            <CalibrationTableEditor rows={calibrationRows} onChange={setCalibrationRows} />
          )}

          {/* Oil Type */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>نوع الزيت</label>
            <select
              value={oilType}
              onChange={e => {
                setOilType(e.target.value);
                const oil = OIL_DATABASE.find(o => o.name === e.target.value);
                if (oil) setDensity(oil.density.toString());
              }}
              style={{ width: '100%', height: 52, background: '#0f172a', border: '1.5px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 16, padding: '0 12px', direction: 'rtl' }}
            >
              <option value="">-- اختياري --</option>
              {OIL_DATABASE.map(o => <option key={o.id} value={o.name}>{o.name}</option>)}
            </select>
          </div>

          <InputField label="الكثافة (كغ/لتر)" value={density} onChange={setDensity} unit="كغ/لتر" placeholder="0.870" />

          {!editMode && <InputField label="الكمية الحالية (لتر)" value={initVolume} onChange={setInitVolume} unit="لتر" placeholder="0" />}

          {error && <div style={{ background: '#7f1d1d', color: '#fca5a5', padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 14 }}>{error}</div>}

          <button onClick={handleSave} style={{ width: '100%', height: 56, background: '#22c55e', border: 'none', borderRadius: 10, color: '#fff', fontSize: 18, fontWeight: 700, cursor: 'pointer' }}>
            {editMode ? 'حفظ التعديلات' : 'إضافة الخزان'}
          </button>
        </div>
      )}

      {/* Tank List */}
      {tanks.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#475569' }}>لا يوجد خزانات مضافة</div>
      )}
      {tanks.map(tank => (
        <TankCard key={tank.id} tank={tank} onClick={() => onSelectTank(tank.id)} />
      ))}
    </div>
  );
}
