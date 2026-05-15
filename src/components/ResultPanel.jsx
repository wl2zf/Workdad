import FillBar from './FillBar.jsx';

function Row({ label, value, color }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 0',
      borderBottom: '1px solid #1e293b',
    }}>
      <span style={{ color: '#94a3b8', fontSize: 14 }}>{label}</span>
      <span style={{ color: color || '#f1f5f9', fontSize: 20, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

export default function ResultPanel({ results }) {
  const { totalVolume, currentVolume, freeVolume, fillPercent, weight, density } = results;
  const fmt = (n) => n == null ? '—' : Number(n).toLocaleString('ar-SA', { maximumFractionDigits: 1 });

  return (
    <div style={{
      backgroundColor: '#1e293b',
      borderRadius: 12,
      padding: 16,
      marginTop: 16,
    }}>
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ color: '#94a3b8', fontSize: 13 }}>نسبة الامتلاء</span>
          <span style={{
            color: fillPercent >= 70 ? '#22c55e' : fillPercent >= 30 ? '#eab308' : '#ef4444',
            fontWeight: 700, fontSize: 18,
          }}>{fmt(fillPercent)}%</span>
        </div>
        <FillBar percent={fillPercent} height={14} />
      </div>

      {totalVolume != null && <Row label="السعة الكلية" value={`${fmt(totalVolume)} لتر`} />}
      {currentVolume != null && <Row label="الكمية الحالية" value={`${fmt(currentVolume)} لتر`} color="#3b82f6" />}
      {freeVolume != null && <Row label="الفراغ المتبقي" value={`${fmt(freeVolume)} لتر`} color="#f59e0b" />}
      {weight != null && <Row label="الوزن التقريبي" value={`${fmt(weight)} كغ`} />}
      {density != null && <Row label="الكثافة" value={`${density} كغ/لتر`} />}
    </div>
  );
}
