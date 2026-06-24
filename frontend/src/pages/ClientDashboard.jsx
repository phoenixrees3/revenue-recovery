import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchClient, fetchMetrics, fetchLeads } from '../api';
import MetricCard from '../components/MetricCard';

export default function ClientDashboard() {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetchClient(id).then(setClient);
    fetchMetrics(id).then(setMetrics);
    fetchLeads(id).then(setLeads);
  }, [id]);

  if (!client || !metrics) return <p style={{ color: '#94a3b8', padding: 40 }}>Loading…</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#f1f5f9' }}>{client.name}</h1>
      <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{client.company} · {client.email}</p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <MetricCard label="Leads" value={metrics.totalLeads} />
        <MetricCard label="Revenue" value={`$${metrics.totalRevenue.toLocaleString()}`} />
        <MetricCard label="Conversion" value={`${metrics.conversionRate}%`} />
        <MetricCard label="Repeat Rate" value={`${metrics.repeatRate}%`} />
        <MetricCard label="Avg Time to Close" value={`${metrics.avgTimeToClose}d`} />
      </div>

      <h2 style={{ color: '#f1f5f9', marginBottom: '1rem' }}>Leads</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8', fontSize: 13, textAlign: 'left' }}>
            <th style={{ padding: '0.5rem' }}>Source</th>
            <th style={{ padding: '0.5rem' }}>Status</th>
            <th style={{ padding: '0.5rem' }}>Value</th>
            <th style={{ padding: '0.5rem' }}>Created</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(l => (
            <tr key={l.id} style={{ borderBottom: '1px solid #1e293b', color: '#cbd5e1', fontSize: 14 }}>
              <td style={{ padding: '0.5rem' }}>{l.source}</td>
              <td style={{ padding: '0.5rem' }}>{l.status}</td>
              <td style={{ padding: '0.5rem' }}>${l.value.toLocaleString()}</td>
              <td style={{ padding: '0.5rem' }}>{l.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
