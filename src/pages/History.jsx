import { useState, useEffect } from 'react';
import { Trash2, Download } from 'lucide-react';
import { getOperations, deleteOperation } from '../utils/storage.js';
import { getAllTanksWithStatus } from '../utils/tankManager.js';

const TYPE_LABELS = { filling: 'إضافة', withdrawal: 'سحب', transfer: 'نقل' };
const TYPE_COLORS = { filling: '#22c55e', withdrawal: '#ef4444', transfer: '#3b82f6' };
const TYPE_SIGNS  = { filling: '+', withdrawal: '-', transfer: '⇄' };

function exportCSV(ops) {
  const header = ['التاريخ', 'النوع', 'الخزان', 'الكمية (لتر)', 'قبل (لتر)', 'بعد (لتر)', 'ملاحظة'];
  const rows = ops.map(op => {
    const date = new Date(op.timestamp).toLocaleString('ar-SA');
    const type = TYPE_LABELS[op.type] || op.type;
    const tank = op.type === 'transfer'
      ? `${op.fromTankName} → ${op.toTankName}`
      : (op.tankName || '');
    const before = op.volumeBefore != null ? op.volumeBefore : '';
    const after = op.volumeAfter != null ? op.volumeAfter : '';
    return [date, type, tank, op.amount ?? '', before, after, op.note || ''];
  });
  const csv = [header, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `سجل_العمليات_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function History() {
  const [ops, setOps] = useState([]);
  const [tanks, setTanks] = useState([]);
  const [filterTank, setFilterTank] = useState('');
  const [filterType, setFilterType] = useState('');

  const load = () => {
    setOps(getOperations());
    setTanks(getAllTanksWithStatus());
  };

  useEffect(() => { load(); }, []);

  const handleDelete = (id) => {
    deleteOperation(id);
    load();
  };

  const filtered = ops.filter(op => {
    if (filterTank && op.tankId !== filterTank && op.fromTankId !== filterTank && op.toTankId !== filterTank) return false;
    if (filterType && op.type !== filterType) return false;
    return true;
  });

  const fmt = n => Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 1 });
  const fmtDate = ts => {
    const d = new Date(ts);
    return `${d.toLocaleDateString('ar-SA')} ${d.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}`;
  };

  const totalIn = ops.filter(o => o.type === 'filling').reduce((s, o) => s + (o.amount || 0), 0);
  const totalOut = ops.filter(o => o.type === 'withdrawal').reduce((s, o) => s + (o.amount || 0), 0);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>سجل العمليات</h2>
        {ops.length > 0 && (
          <button
            onClick={() => exportCSV(filtered.length > 0 ? filtered : ops)}
            style={{
              background: '#1e293b', border: '1px solid #334155', borderRadius: 8,
              color: '#94a3b8', padding: '8px 12px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6, fontSize: 13,
            }}
          >
            <Download size={15} /> تصدير CSV
          </button>
        )}
      </div>

      {/* Summary */}
      {ops.length > 0 && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <div style={{ flex: 1, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#86efac' }}>إجمالي الدخول</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#22c55e' }}>{fmt(totalIn)} لتر</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#fca5a5' }}>إجمالي الخروج</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#ef4444' }}>{fmt(totalOut)} لتر</div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <select
          value={filterTank}
          onChange={e => setFilterTank(e.target.value)}
          style={{ flex: 1, height: 44, background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 14, padding: '0 10px', direction: 'rtl' }}
        >
          <option value="">كل الخزانات</option>
          {tanks.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          style={{ flex: 1, height: 44, background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9', fontSize: 14, padding: '0 10px', direction: 'rtl' }}
        >
          <option value="">كل الأنواع</option>
          <option value="filling">إضافة</option>
          <option value="withdrawal">سحب</option>
          <option value="transfer">نقل</option>
        </select>
      </div>

      {/* Operations List */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#475569' }}>لا يوجد عمليات</div>
      ) : (
        filtered.map(op => (
          <div
            key={op.id}
            style={{
              background: '#1e293b', borderRadius: 12, padding: 14,
              marginBottom: 10, position: 'relative',
              borderRight: `4px solid ${TYPE_COLORS[op.type] || '#334155'}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{
                    background: `${TYPE_COLORS[op.type]}22`,
                    color: TYPE_COLORS[op.type],
                    padding: '2px 10px', borderRadius: 20, fontSize: 13, fontWeight: 700,
                  }}>
                    {TYPE_LABELS[op.type]}
                  </span>
                  {op.type === 'transfer' && (
                    <span style={{ fontSize: 12, color: '#64748b' }}>
                      {op.fromTankName} → {op.toTankName}
                    </span>
                  )}
                  {op.type !== 'transfer' && (
                    <span style={{ fontSize: 13, color: '#64748b' }}>{op.tankName}</span>
                  )}
                </div>
                {op.note && <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>{op.note}</div>}
                <div style={{ fontSize: 11, color: '#475569' }}>{fmtDate(op.timestamp)}</div>

                {op.type !== 'transfer' && op.volumeBefore != null && (
                  <div style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>
                    قبل: {fmt(op.volumeBefore)} → بعد: {fmt(op.volumeAfter)} لتر
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ textAlign: 'left' }}>
                  <span style={{ color: TYPE_COLORS[op.type], fontSize: 22, fontWeight: 800 }}>
                    {TYPE_SIGNS[op.type]}{fmt(op.amount)}
                  </span>
                  <span style={{ color: '#64748b', fontSize: 12 }}> لتر</span>
                </div>
                <button
                  onClick={() => handleDelete(op.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 4 }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
