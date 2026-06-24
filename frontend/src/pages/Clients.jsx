import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchClients } from '../api';

export default function Clients() {
  const [clients, setClients] = useState([]);
  useEffect(() => { fetchClients().then(setClients); }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#f1f5f9', marginBottom: '1.5rem' }}>Clients</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8', fontSize: 13, textAlign: 'left' }}>
            <th style={{ padding: '0.5rem' }}>Name</th>
            <th style={{ padding: '0.5rem' }}>Company</th>
            <th style={{ padding: '0.5rem' }}>Email</th>
            <th style={{ padding: '0.5rem' }}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id} style={{ borderBottom: '1px solid #1e293b', color: '#cbd5e1', fontSize: 14 }}>
              <td style={{ padding: '0.5rem' }}>
                <Link to={`/clients/${c.id}`} style={{ color: '#38bdf8', textDecoration: 'none' }}>{c.name}</Link>
              </td>
              <td style={{ padding: '0.5rem' }}>{c.company}</td>
              <td style={{ padding: '0.5rem' }}>{c.email}</td>
              <td style={{ padding: '0.5rem' }}>{c.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
