const BASE = 'http://localhost:3001/api';

export async function fetchMetrics(clientId) {
  const url = clientId ? `${BASE}/metrics?clientId=${clientId}` : `${BASE}/metrics`;
  const res = await fetch(url);
  return res.json();
}

export async function fetchRevenueOverTime() {
  const res = await fetch(`${BASE}/metrics/revenue-over-time`);
  return res.json();
}

export async function fetchLeadsBySource() {
  const res = await fetch(`${BASE}/metrics/leads-by-source`);
  return res.json();
}

export async function fetchClients() {
  const res = await fetch(`${BASE}/clients`);
  return res.json();
}

export async function fetchClient(id) {
  const res = await fetch(`${BASE}/clients/${id}`);
  return res.json();
}

export async function fetchLeads(clientId) {
  const url = clientId ? `${BASE}/leads?clientId=${clientId}` : `${BASE}/leads`;
  const res = await fetch(url);
  return res.json();
}

export async function fetchQuotes() {
  const res = await fetch(`${BASE}/quotes`);
  return res.json();
}

export async function fetchBookings() {
  const res = await fetch(`${BASE}/bookings`);
  return res.json();
}
