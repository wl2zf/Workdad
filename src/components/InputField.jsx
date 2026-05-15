export default function InputField({ label, value, onChange, unit = '', placeholder = '0', min = 0, step = 'any' }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        <input
          type="number"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          step={step}
          style={{
            flex: 1,
            height: 56,
            background: '#1e293b',
            border: '1.5px solid #334155',
            borderRadius: unit ? '8px 0 0 8px' : 8,
            color: '#f1f5f9',
            fontSize: 22,
            padding: '0 14px',
            outline: 'none',
            textAlign: 'center',
            direction: 'ltr',
          }}
          onFocus={e => e.target.style.borderColor = '#3b82f6'}
          onBlur={e => e.target.style.borderColor = '#334155'}
        />
        {unit && (
          <span style={{
            height: 56,
            padding: '0 12px',
            display: 'flex',
            alignItems: 'center',
            background: '#0f172a',
            border: '1.5px solid #334155',
            borderLeft: 'none',
            borderRadius: '0 8px 8px 0',
            color: '#64748b',
            fontSize: 14,
            whiteSpace: 'nowrap',
          }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
