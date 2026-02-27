const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

function toAddress(row) {
  if (!row) return null;
  return {
    id: row.id,
    label: row.label,
    street: row.street,
    city: row.city,
    postal_code: row.postal_code,
    country: row.country,
    created_at: row.created_at,
  };
}

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY id').all(req.session.userId);
    res.json(rows.map(toAddress));
  } catch (e) {
    next(e);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const row = db.prepare('SELECT * FROM addresses WHERE id = ? AND user_id = ?').get(req.params.id, req.session.userId);
    if (!row) return res.status(404).json({ error: true, message: 'Adresse non trouvée' });
    res.json(toAddress(row));
  } catch (e) {
    next(e);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { label, street, city, postal_code, country } = req.body;
    if (!street || !city || !postal_code) {
      return res.status(400).json({ error: true, message: 'Rue, ville et code postal sont requis' });
    }
    const stmt = db.prepare(`
      INSERT INTO addresses (user_id, label, street, city, postal_code, country)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      req.session.userId,
      label || null,
      street,
      city,
      postal_code,
      country || 'France'
    );
    const row = db.prepare('SELECT * FROM addresses WHERE id = last_insert_rowid()').get();
    res.status(201).json(toAddress(row));
  } catch (e) {
    next(e);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const { label, street, city, postal_code, country } = req.body;
    const existing = db.prepare('SELECT * FROM addresses WHERE id = ? AND user_id = ?').get(req.params.id, req.session.userId);
    if (!existing) return res.status(404).json({ error: true, message: 'Adresse non trouvée' });
    if (!street || !city || !postal_code) {
      return res.status(400).json({ error: true, message: 'Rue, ville et code postal sont requis' });
    }
    db.prepare(`
      UPDATE addresses SET label = ?, street = ?, city = ?, postal_code = ?, country = ?
      WHERE id = ? AND user_id = ?
    `).run(label || null, street, city, postal_code, country || 'France', req.params.id, req.session.userId);
    const row = db.prepare('SELECT * FROM addresses WHERE id = ?').get(req.params.id);
    res.json(toAddress(row));
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(req.params.id, req.session.userId);
    if (result.changes === 0) return res.status(404).json({ error: true, message: 'Adresse non trouvée' });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
