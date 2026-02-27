const express = require('express');
const router = express.Router();
const { db } = require('../db');

function toPost(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    date: row.date,
    cover: row.cover ?? undefined,
    excerpt: row.excerpt ?? undefined,
    content: row.content ?? undefined,
  };
}

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM blog_posts ORDER BY date DESC').all();
    res.json(rows.map(toPost));
  } catch (e) {
    next(e);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const row = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: true, message: 'Article non trouvé' });
    res.json(toPost(row));
  } catch (e) {
    next(e);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { id, title, date, cover, excerpt, content } = req.body;
    if (!id || !title || !date) {
      return res.status(400).json({ error: true, message: 'id, title et date (YYYY-MM-DD) sont requis' });
    }
    const stmt = db.prepare(`
      INSERT INTO blog_posts (id, title, date, cover, excerpt, content)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(id, title, date, cover ?? null, excerpt ?? null, content ?? null);
    res.status(201).json(toPost(db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(id)));
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT_PRIMARYKEY') {
      return res.status(409).json({ error: true, message: 'Un article avec cet id existe déjà' });
    }
    next(e);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const { title, date, cover, excerpt, content } = req.body;
    const existing = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ error: true, message: 'Article non trouvé' });
    if (!title || !date) {
      return res.status(400).json({ error: true, message: 'title et date sont requis' });
    }
    const stmt = db.prepare(`
      UPDATE blog_posts SET title = ?, date = ?, cover = ?, excerpt = ?, content = ?
      WHERE id = ?
    `);
    stmt.run(title, date, cover ?? null, excerpt ?? null, content ?? null, req.params.id);
    res.json(toPost(db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(req.params.id)));
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM blog_posts WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: true, message: 'Article non trouvé' });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
