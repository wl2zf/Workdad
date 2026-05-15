export default function FillBar({ percent, height = 12 }) {
  const color = percent >= 70 ? '#22c55e' : percent >= 30 ? '#eab308' : '#ef4444';
  return (
    <div style={{
      width: '100%', height, backgroundColor: '#0f172a',
      borderRadius: height, overflow: 'hidden',
    }}>
      <div style={{
        width: `${Math.min(100, Math.max(0, percent))}%`,
        height: '100%',
        backgroundColor: color,
        borderRadius: height,
        transition: 'width 0.4s ease',
      }} />
    </div>
  );
}
