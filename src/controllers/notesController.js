const db = require('../models/db');

exports.listNotes = (req, res) => {
  const { id } = req.params;
  const notes = db.prepare('SELECT * FROM notes WHERE leadId = ? ORDER BY createdAt ASC').all(id);
  return res.json(notes);
};

exports.addNote = (req, res) => {
  const { id } = req.params; // leadId
  const { body } = req.body;
  const userId = req.user.id;

  const stmt = db.prepare(`
    INSERT INTO notes (leadId, authorId, body, createdAt) VALUES (?, ?, ?, datetime('now'))
  `);
  const info = stmt.run(id, userId, body);

  return res.json({ id: info.lastInsertRowid, body });
};
