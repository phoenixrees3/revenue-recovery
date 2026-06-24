import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/clients', label: 'Clients' },
  { to: '/leads', label: 'Leads' },
  { to: '/metrics', label: 'Metrics' },
];

export default function Nav() {
  return (
    <nav style={{
      background: '#0f172a', padding: '0.75rem 2rem',
      display: 'flex', alignItems: 'center', gap: '1.5rem',
      borderBottom: '1px solid #1e293b',
    }}>
      <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: 18, marginRight: 'auto' }}>
        InboundRev Recovery
      </span>
      {links.map(l => (
        <NavLink
          key={l.to}
          to={l.to}
          style={({ isActive }) => ({
            color: isActive ? '#38bdf8' : '#94a3b8',
            textDecoration: 'none', fontSize: 14, fontWeight: isActive ? 600 : 400,
          })}
        >
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}
