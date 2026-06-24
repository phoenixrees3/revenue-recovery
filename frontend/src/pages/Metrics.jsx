import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchMetrics, fetchLeadsBySource } from '../api';
import MetricCard from '../components/MetricCard';

const COLORS = ['#38bdf8', '#818cf8', '#34d399', '#fbbf24', '#f87171'];

export default function Metrics() {
  const [metrics, setMetrics] = useState(null);
  const [sources, setSources] = useState([]);

  useEffect(() => {
    fetchMetrics().then(setMetrics);
    fetchLeadsBySource().then(setSources);
  }, []);

  if (!metrics) return <p style={{ color: '#94a3b8', padding: 40 }}>Loading…</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#f1f5f9', marginBottom: '1.5rem' }}>Metrics</h1>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <MetricCard label="Total Leads" value={metrics.totalLeads} />
        <MetricCard label="Total Revenue" value={`$${metrics.totalRevenue.toLocaleString()}`} />
        <MetricCard label="Conversion Rate" value={`${metrics.conversionRate}%`} />
        <MetricCard label="Repeat Rate" value={`${metrics.repeatRate}%`} />
        <MetricCard label="Avg Time to Close" value={`${metrics.avgTimeToClose}d`} />
      </div>

      <div style={{ background: '#1e293b', borderRadius: 12, padding: '1.25rem', maxWidth: 500 }}>
        <h3 style={{ color: '#f1f5f9', marginBottom: '1rem' }}>Lead Sources</h3>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={sources} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {sources.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
