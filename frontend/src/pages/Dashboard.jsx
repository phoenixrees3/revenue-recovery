import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchMetrics, fetchRevenueOverTime, fetchLeadsBySource } from '../api';
import MetricCard from '../components/MetricCard';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [sources, setSources] = useState([]);

  useEffect(() => {
    fetchMetrics().then(setMetrics);
    fetchRevenueOverTime().then(setRevenue);
    fetchLeadsBySource().then(setSources);
  }, []);

  if (!metrics) return <p style={{ color: '#94a3b8', padding: 40 }}>Loading…</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#f1f5f9', marginBottom: '1.5rem' }}>Dashboard</h1>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <MetricCard label="Total Leads" value={metrics.totalLeads} />
        <MetricCard label="Revenue" value={`$${metrics.totalRevenue.toLocaleString()}`} />
        <MetricCard label="Conversion Rate" value={`${metrics.conversionRate}%`} />
        <MetricCard label="Repeat Rate" value={`${metrics.repeatRate}%`} />
        <MetricCard label="Avg Time to Close" value={`${metrics.avgTimeToClose}d`} />
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 2, minWidth: 300, background: '#1e293b', borderRadius: 12, padding: '1.25rem' }}>
          <h3 style={{ color: '#f1f5f9', marginBottom: '1rem' }}>Revenue Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenue}>
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#38bdf8" fill="#38bdf820" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: 1, minWidth: 200, background: '#1e293b', borderRadius: 12, padding: '1.25rem' }}>
          <h3 style={{ color: '#f1f5f9', marginBottom: '1rem' }}>Leads by Source</h3>
          {sources.map(s => (
            <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', color: '#cbd5e1', fontSize: 14 }}>
              <span>{s.name}</span><span style={{ color: '#38bdf8' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
