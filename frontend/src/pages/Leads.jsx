import { useEffect, useState } from 'react';
import { fetchLeads } from '../api';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  useEffect(() => { fetchLeads().then(setLeads); }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#f1f5f9', marginBottom: '1.5rem' }}>All Leads</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8', fontSize: 13, textAlign: 'left' }}>
            <th style={{ padding: '0.5rem' }}>Client</th>
            <th style={{ padding: '0.5rem' }}>Source</th>
            <th style={{ padding: '0.5rem' }}>Status</th>
            <th style={{ padding: '0.5rem' }}>Value</th>
            <th style={{ padding: '0.5rem' }}>Created</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(l => (
            <tr key={l.id} style={{ borderBottom: '1px solid #1e293b', color: '#cbd5e1', fontSize: 14 }}>
              <td style={{ padding: '0.5rem' }}>{l.client_name}</td>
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
