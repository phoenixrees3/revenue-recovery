const express = require('express');
const cors = require('cors');
const db = require('./db');
const seed = require('./seed');

const app = express();
app.use(cors());
app.use(express.json());

// Auto-seed on empty
const { count } = db.prepare('SELECT COUNT(*) as count FROM clients').get();
if (count === 0) {
  console.log('No clients found — seeding demo data...');
  seed();
}

// ── Metrics ──
app.get('/api/metrics', (req, res) => {
  const clientId = req.query.clientId;
  const where = clientId ? 'WHERE l.client_id = ?' : '';
  const params = clientId ? [clientId] : [];

  const totalLeads = db.prepare(`SELECT COUNT(*) as v FROM leads l ${where}`).get(...params).v;
  const totalRevenue = db.prepare(`SELECT COALESCE(SUM(q.amount), 0) as v FROM quotes q JOIN leads l ON q.lead_id = l.id ${where} WHERE q.status = 'accepted' ${clientId ? 'AND l.client_id = ?' : ''}`).get(...(clientId ? [clientId, clientId] : [])).v;
  const closedWon = db.prepare(`SELECT COUNT(*) as v FROM leads l ${clientId ? 'WHERE l.client_id = ? AND' : 'WHERE'} l.status = 'closed-won'`).get(...params).v;
  const conversionRate = totalLeads > 0 ? Math.round((closedWon / totalLeads) * 100) : 0;

  // Repeat rate: leads with >1 booking / leads with ≥1 booking
  const repeatRate = db.prepare(`
    SELECT
      CASE WHEN total_with_bookings = 0 THEN 0
           ELSE ROUND(CAST(multi_booking AS REAL) / total_with_bookings * 100)
      END as v
    FROM (
      SELECT
        COUNT(*) as total_with_bookings,
        SUM(CASE WHEN booking_count > 1 THEN 1 ELSE 0 END) as multi_booking
      FROM (
        SELECT l.id, COUNT(b.id) as booking_count
        FROM leads l
        JOIN bookings b ON b.lead_id = l.id
        ${clientId ? 'WHERE l.client_id = ?' : ''}
        GROUP BY l.id
        HAVING booking_count >= 1
      )
    )
  `).get(...params).v;

  // Avg time to close (days) for closed-won deals
  const avgTimeToClose = db.prepare(`
    SELECT COALESCE(ROUND(AVG(
      julianday(q.accepted_at) - julianday(l.created_at)
    ), 1), 0) as v
    FROM quotes q
    JOIN leads l ON q.lead_id = l.id
    ${clientId ? 'WHERE l.client_id = ? AND' : 'WHERE'} q.status = 'accepted' AND q.accepted_at IS NOT NULL
  `).get(...params).v;

  res.json({ totalLeads, totalRevenue, conversionRate, repeatRate, avgTimeToClose });
});

// ── Revenue over time ──
app.get('/api/metrics/revenue-over-time', (req, res) => {
  const rows = db.prepare(`
    SELECT date(q.accepted_at) as date, SUM(q.amount) as revenue
    FROM quotes q
    WHERE q.status = 'accepted' AND q.accepted_at IS NOT NULL
    GROUP BY date(q.accepted_at)
    ORDER BY date
  `).all();
  res.json(rows);
});

// ── Leads by source ──
app.get('/api/metrics/leads-by-source', (req, res) => {
  const rows = db.prepare(`
    SELECT source as name, COUNT(*) as value FROM leads GROUP BY source ORDER BY value DESC
  `).all();
  res.json(rows);
});

// ── CRUD: Clients ──
app.get('/api/clients', (req, res) => {
  res.json(db.prepare('SELECT * FROM clients ORDER BY created_at DESC').all());
});

app.get('/api/clients/:id', (req, res) => {
  const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(req.params.id);
  if (!client) return res.status(404).json({ error: 'Not found' });
  res.json(client);
});

// ── CRUD: Leads ──
app.get('/api/leads', (req, res) => {
  const clientId = req.query.clientId;
  if (clientId) {
    res.json(db.prepare('SELECT * FROM leads WHERE client_id = ? ORDER BY created_at DESC').all(clientId));
  } else {
    res.json(db.prepare('SELECT l.*, c.name as client_name FROM leads l JOIN clients c ON l.client_id = c.id ORDER BY l.created_at DESC').all());
  }
});

// ── CRUD: Quotes ──
app.get('/api/quotes', (req, res) => {
  res.json(db.prepare('SELECT q.*, l.status as lead_status FROM quotes q JOIN leads l ON q.lead_id = l.id ORDER BY q.created_at DESC').all());
});

// ── CRUD: Bookings ──
app.get('/api/bookings', (req, res) => {
  res.json(db.prepare('SELECT b.*, l.client_id FROM bookings b JOIN leads l ON b.lead_id = l.id ORDER BY b.scheduled_at DESC').all());
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API running on :${PORT}`));
