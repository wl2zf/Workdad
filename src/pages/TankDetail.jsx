import { useState, useEffect } from 'react';
import { ArrowRight, Plus, Minus, MoveRight, Ruler, Pencil, Trash2 } from 'lucide-react';
import FillBar from '../components/FillBar.jsx';
import ResultPanel from '../components/ResultPanel.jsx';
import InputField from '../components/InputField.jsx';
import { getTankById, getOperations, deleteTank } from '../utils/storage.js';
import { doFilling, doWithdrawal, doTransfer, getAllTanksWithStatus } from '../utils/tankManager.js';
import { calcVolumeAtHeight, calcFromCalibration } from '../utils/calculations.js';

const OP = { NONE: '', FILL: 'fill', WITHDRAW: 'withdraw', TRANSFER: 'transfer', DIPSTICK: 'dipstick' };

function OpLabel(type) {
  return { filling: 'إضافة', withdrawal: 'سحب', transfer: 'نقل' }[type] || type;
}
function OpColor(type) {
  return { filling: '#22c55e', withdrawal: '#ef4444', transfer: '#3b82f6' }[type] || '#94a3b8';
}

export default function TankDetail({ tankId, onBack, onEditTank }) {
  const [tank, setTank] = useState(null);
  const [ops, setOps] = useState([]);
  const [otherTanks, setOtherTanks] = useState([]);
  const [mode, setMode] = useState(OP.NONE);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [toTankId, setToTankId] = useState('');
  const [dipstick, setDipstick] = useState('');
  const [dipstickResult, setDipstickResult] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = () => {
    const t = getTankById(tankId);
    setTank(t);
    setOps(getOperations(tankId).slice(0, 15));
    setOtherTanks(getAllTanksWithStatus().filter(x => x.id !== tankId));
  };

  useEffect(() => { load(); }, [tankId]);

  if (!tank) return null;

  const freeVolume = Math.max(0, tank.totalVolume - tank.currentVolume);
  const pct = tank.totalVolume > 0 ? (tank.currentVolume / tank.totalVolume) * 100 : 0;
  const fmt = n => Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 1 });

  const handleSubmit = () => {
    setError('');
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) { setError('أدخل كمية صحيحة'); return; }
    try {
      if (mode === OP.FILL) doFilling(tankId, amt, note);
      else if (mode === OP.WITHDRAW) doWithdrawal(tankId, amt, note);
      else if (mode === OP.TRANSFER) {
        if (!toTankId) { setError('اختر خزان الهدف'); return; }
        doTransfer(tankId, toTankId, amt, note);
      }
      setSuccess('تمت العملية بنجاح ✓');
      setAmount(''); setNote(''); setToTankId(''); setMode(OP.NONE);
      load();
      setTimeout(() => setSuccess(''), 2000);
    } catch (e) { setError(e.message); }
  };

  const handleDipstick = () => {
    const h = parseFloat(dipstick);
    if (!h || h < 0) { setDipstickResult(null); return; }
    let vol;
    if (tank.type === 'irregular') {
      vol = calcFromCalibration(tank.calibrationTable, h);
    } else {
      vol = calcVolumeAtHeight(tank.type, tank.dimensions || {}, h);
    }
    setDipstickResult(vol);
  };

  const handleDelete = () => {
    if (window.confirm('حذف هذا الخزان وجميع عملياته؟')) {
      deleteTank(tankId);
      onBack();
    }
  };

  const previewVolume = parseFloat(amount) > 0 ? (
    mode === OP.FILL ? Math.min(tank.currentVolume + parseFloat(amount), tank.totalVolume) :
    mode === OP.WITHDRAW ? Math.max(0, tank.currentVolume - parseFloat(amount)) :
    mode === OP.TRANSFER ? Math.max(0, tank.currentVolume - parseFloat(amount)) : null
  ) : null;

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0 }}>
          <ArrowRight size={24} />
        </button>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>{tank.name}</h2>
          <div style={{ fontSize: 12, color: '#64748b' }}>{tank.oilType || 'نوع الزيت غير محدد'}</div>
        </div>
        <button onClick={() => onEditTank(tank)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
          <Pencil size={20} />
        </button>
        <button onClick={handleDelete} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
          <Trash2 size={20} />
        </button>
      </div>

      {/* Status */}
      <ResultPanel results={{
        totalVolume: tank.totalVolume,
        currentVolume: tank.currentVolume,
        freeVolume,
        fillPercent: pct,
        weight: tank.density ? +(tank.currentVolume * tank.density).toFixed(1) : null,
        density: tank.density || null,
      }} />

      {/* Success / Error */}
      {success && <div style={{ background: '#166534', color: '#86efac', padding: 12, borderRadius: 8, marginTop: 12, textAlign: 'center', fontWeight: 700 }}>{success}</div>}
      {error && <div style={{ background: '#7f1d1d', color: '#fca5a5', padding: 12, borderRadius: 8, marginTop: 12, textAlign: 'center' }}>{error}</div>}

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
        <ActionBtn label="إضافة" Icon={Plus} color="#22c55e" active={mode === OP.FILL} onClick={() => { setMode(mode === OP.FILL ? OP.NONE : OP.FILL); setError(''); }} />
        <ActionBtn label="سحب" Icon={Minus} color="#ef4444" active={mode === OP.WITHDRAW} onClick={() => { setMode(mode === OP.WITHDRAW ? OP.NONE : OP.WITHDRAW); setError(''); }} />
        <ActionBtn label="نقل" Icon={MoveRight} color="#3b82f6" active={mode === OP.TRANSFER} onClick={() => { setMode(mode === OP.TRANSFER ? OP.NONE : OP.TRANSFER); setError(''); }} />
        <ActionBtn label="عصا" Icon={Ruler} color="#f59e0b" active={mode === OP.DIPSTICK} onClick={() => { setMode(mode === OP.DIPSTICK ? OP.NONE : OP.DIPSTICK); setError(''); }} />
      </div>

      {/* Operation Form */}
      {(mode === OP.FILL || mode === OP.WITHDRAW || mode === OP.TRANSFER) && (
        <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginTop: 12 }}>
          <InputField label="الكمية (لتر)" value={amount} onChange={setAmount} unit="لتر" />
          {mode === OP.TRANSFER && (
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>الخزان الهدف</label>
              <select
                value={toTankId}
                onChange={e => setToTankId(e.target.value)}
                style={{ width: '100%', height: 56, background: '#0f172a', border: '1.5px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 18, padding: '0 12px', direction: 'rtl' }}
              >
                <option value="">-- اختر خزان --</option>
                {otherTanks.map(t => (
                  <option key={t.id} value={t.id}>{t.name} (فراغ: {fmt(t.freeVolume)} لتر)</option>
                ))}
              </select>
            </div>
          )}
          <InputField label="ملاحظة (اختياري)" value={note} onChange={setNote} placeholder="—" />
          {previewVolume != null && (
            <div style={{ background: '#0f172a', borderRadius: 8, padding: 10, marginBottom: 12, textAlign: 'center' }}>
              <span style={{ color: '#94a3b8', fontSize: 13 }}>الرصيد بعد العملية: </span>
              <span style={{ color: '#3b82f6', fontSize: 20, fontWeight: 700 }}>{fmt(previewVolume)} لتر</span>
            </div>
          )}
          <button onClick={handleSubmit} style={{ width: '100%', height: 56, background: '#3b82f6', border: 'none', borderRadius: 10, color: '#fff', fontSize: 18, fontWeight: 700, cursor: 'pointer' }}>
            تأكيد العملية
          </button>
        </div>
      )}

      {/* Dipstick */}
      {mode === OP.DIPSTICK && (
        <div style={{ background: '#1e293b', borderRadius: 12, padding: 16, marginTop: 12 }}>
          <InputField label="ارتفاع السائل (سم)" value={dipstick} onChange={v => { setDipstick(v); }} unit="سم" />
          <button onClick={handleDipstick} style={{ width: '100%', height: 52, background: '#f59e0b', border: 'none', borderRadius: 10, color: '#000', fontSize: 17, fontWeight: 700, cursor: 'pointer', marginBottom: 12 }}>
            حساب الكمية
          </button>
          {dipstickResult != null && (
            <div style={{ background: '#0f172a', borderRadius: 8, padding: 14, textAlign: 'center' }}>
              <div style={{ color: '#94a3b8', fontSize: 13, marginBottom: 4 }}>الكمية المقدرة</div>
              <div style={{ color: '#f59e0b', fontSize: 32, fontWeight: 800 }}>{fmt(dipstickResult)} <span style={{ fontSize: 16 }}>لتر</span></div>
            </div>
          )}
        </div>
      )}

      {/* Recent Operations */}
      {ops.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#94a3b8', marginBottom: 10 }}>آخر العمليات</div>
          {ops.map(op => (
            <div key={op.id} style={{
              background: '#1e293b', borderRadius: 10, padding: '10px 14px',
              marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <span style={{ color: OpColor(op.type), fontWeight: 700, fontSize: 14 }}>{OpLabel(op.type)}</span>
                {op.note && <span style={{ color: '#475569', fontSize: 12, marginRight: 8 }}>{op.note}</span>}
                <div style={{ color: '#475569', fontSize: 11, marginTop: 2 }}>
                  {new Date(op.timestamp).toLocaleString('ar-SA')}
                </div>
              </div>
              <div style={{ textAlign: 'left', color: '#f1f5f9', fontSize: 18, fontWeight: 700 }}>
                {op.type === 'withdrawal' ? '-' : op.type === 'filling' ? '+' : '⇄'}{fmt(op.amount)} <span style={{ fontSize: 11 }}>لتر</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ActionBtn({ label, Icon, color, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1, height: 64, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 4,
        background: active ? color : '#1e293b',
        border: `2px solid ${active ? color : '#334155'}`,
        borderRadius: 12, cursor: 'pointer',
        color: active ? '#fff' : color,
        transition: 'all 0.15s',
      }}
    >
      <Icon size={22} />
      <span style={{ fontSize: 12, fontWeight: 700 }}>{label}</span>
    </button>
  );
}
