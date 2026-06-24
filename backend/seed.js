const db = require('./db');

function seed() {
  const clients = [
    { name: 'Alice Johnson', email: 'alice@acme.com', phone: '555-0101', company: 'Acme Corp' },
    { name: 'Bob Smith', email: 'bob@globex.com', phone: '555-0102', company: 'Globex Inc' },
    { name: 'Carol Davis', email: 'carol@initech.com', phone: '555-0103', company: 'Initech' },
    { name: 'Dan Wilson', email: 'dan@umbrella.com', phone: '555-0104', company: 'Umbrella LLC' },
    { name: 'Eve Martinez', email: 'eve@wayneent.com', phone: '555-0105', company: 'Wayne Enterprises' },
  ];

  const insertClient = db.prepare('INSERT INTO clients (name, email, phone, company) VALUES (?, ?, ?, ?)');
  const insertLead = db.prepare('INSERT INTO leads (client_id, source, status, value, created_at) VALUES (?, ?, ?, ?, ?)');
  const insertBooking = db.prepare('INSERT INTO bookings (lead_id, service, scheduled_at, completed) VALUES (?, ?, ?, ?)');
  const insertQuote = db.prepare('INSERT INTO quotes (lead_id, amount, status, accepted_at, created_at) VALUES (?, ?, ?, ?, ?)');

  const sources = ['website', 'referral', 'google', 'facebook', 'cold-call'];
  const statuses = ['new', 'contacted', 'qualified', 'closed-won', 'closed-lost'];
  const services = ['HVAC Repair', 'AC Install', 'Duct Cleaning', 'Maintenance Plan', 'Emergency Service'];

  const transaction = db.transaction(() => {
    for (const c of clients) {
      const { lastInsertRowid: clientId } = insertClient.run(c.name, c.email, c.phone, c.company);

      const leadCount = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < leadCount; i++) {
        const daysAgo = Math.floor(Math.random() * 90);
        const createdAt = new Date(Date.now() - daysAgo * 86400000).toISOString().slice(0, 19).replace('T', ' ');
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const value = Math.round((500 + Math.random() * 9500) * 100) / 100;

        const { lastInsertRowid: leadId } = insertLead.run(
          clientId,
          sources[Math.floor(Math.random() * sources.length)],
          status,
          value,
          createdAt
        );

        const bookingCount = Math.random() > 0.3 ? 1 + Math.floor(Math.random() * 3) : 0;
        for (let j = 0; j < bookingCount; j++) {
          const futDays = Math.floor(Math.random() * 30);
          const scheduledAt = new Date(Date.now() + futDays * 86400000).toISOString().slice(0, 19).replace('T', ' ');
          insertBooking.run(leadId, services[Math.floor(Math.random() * services.length)], scheduledAt, Math.random() > 0.5 ? 1 : 0);
        }

        if (status === 'closed-won' || Math.random() > 0.4) {
          const qStatus = status === 'closed-won' ? 'accepted' : (Math.random() > 0.5 ? 'pending' : 'rejected');
          const closeDays = Math.floor(Math.random() * 30) + 1;
          const acceptedAt = qStatus === 'accepted'
            ? new Date(new Date(createdAt).getTime() + closeDays * 86400000).toISOString().slice(0, 19).replace('T', ' ')
            : null;
          insertQuote.run(leadId, value, qStatus, acceptedAt, createdAt);
        }
      }
    }
  });

  transaction();
  console.log('Demo data seeded.');
}

module.exports = seed;

if (require.main === module) seed();
