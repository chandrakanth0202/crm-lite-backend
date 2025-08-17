const db = require('../models/db');
const { computeBadge } = require('../utils/date');

exports.listLeads = (req, res) => {
  const { status, due } = req.query;
  let query = 'SELECT * FROM leads';
  let params = [];

  if (status) {
    query += ' WHERE status = ?';
    params.push(status);
  }

  const leads = db.prepare(query).all(...params);

  const today = new Date().toISOString().slice(0, 10);
  const enriched = leads.map(l => ({
    ...l,
    badge: computeBadge(l, today)
  }));

  let filtered = enriched;
  if (due === 'today') {
    filtered = enriched.filter(l => l.badge === 'Today');
  } else if (due === 'overdue') {
    filtered = enriched.filter(l => l.badge === 'Overdue');
  }

  return res.json(filtered);
};

exports.createLead = (req, res) => {
  const { name, company, email, phone, status, nextFollowUp } = req.body;
  const stmt = db.prepare(`
    INSERT INTO leads (name, company, email, phone, status, nextFollowUp, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `);
  const info = stmt.run(name, company, email, phone, status || 'New', nextFollowUp || null);
  return res.json({ id: info.lastInsertRowid });
};

exports.getLead = (req, res) => {
  const { id } = req.params;
  const lead = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  return res.json(lead);
};

exports.updateLead = (req, res) => {
  const { id } = req.params;
  const { name, company, email, phone, status, nextFollowUp } = req.body;

  const stmt = db.prepare(`
    UPDATE leads SET name=?, company=?, email=?, phone=?, status=?, nextFollowUp=?, updatedAt=datetime('now') WHERE id=?
  `);
  stmt.run(name, company, email, phone, status, nextFollowUp, id);

  return res.json({ success: true });
};

exports.deleteLead = (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM leads WHERE id = ?').run(id);
  return res.json({ success: true });
};
