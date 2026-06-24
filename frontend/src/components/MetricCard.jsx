export default function MetricCard({ label, value, sub }) {
  return (
    <div style={{
      background: '#1e293b', borderRadius: 12, padding: '1.25rem 1.5rem',
      minWidth: 180, flex: '1 1 180px',
    }}>
      <div style={{ color: '#94a3b8', fontSize: 13, marginBottom: 4 }}>{label}</div>
      <div style={{ color: '#f1f5f9', fontSize: 28, fontWeight: 700 }}>{value}</div>
      {sub && <div style={{ color: '#64748b', fontSize: 12, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
