const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare(`
      SELECT c.product_id, c.quantity, p.name, p.price, p.cover
      FROM cart c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = ?
    `).all(req.session.userId);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.post('/merge', (req, res, next) => {
  try {
    const items = req.body.items || [];
    const userId = req.session.userId;
    const mergeStmt = db.prepare(`
      INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)
      ON CONFLICT(user_id, product_id) DO UPDATE SET
        quantity = quantity + excluded.quantity,
        updated_at = CURRENT_TIMESTAMP
    `);
    for (const it of items) {
      const id = it.product_id || it.id;
      const qty = Math.max(1, parseInt(it.quantity, 10) || 1);
      if (id) mergeStmt.run(userId, id, qty);
    }
    const rows = db.prepare(`
      SELECT c.product_id, c.quantity, p.name, p.price, p.cover
      FROM cart c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = ?
    `).all(userId);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { product_id, quantity } = req.body;
    if (!product_id) return res.status(400).json({ error: true, message: 'product_id requis' });
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const userId = req.session.userId;
    db.prepare(`
      INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)
      ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = quantity + ?, updated_at = CURRENT_TIMESTAMP
    `).run(userId, product_id, qty, qty);
    const rows = db.prepare(`
      SELECT c.product_id, c.quantity, p.name, p.price, p.cover
      FROM cart c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = ?
    `).all(userId);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.put('/:productId', (req, res, next) => {
  try {
    const quantity = parseInt(req.body.quantity, 10);
    if (isNaN(quantity) || quantity < 0) {
      return res.status(400).json({ error: true, message: 'quantity invalide' });
    }
    const userId = req.session.userId;
    const productId = req.params.productId;
    if (quantity === 0) {
      db.prepare('DELETE FROM cart WHERE user_id = ? AND product_id = ?').run(userId, productId);
    } else {
      const result = db.prepare('UPDATE cart SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?').run(quantity, userId, productId);
      if (result.changes === 0) {
        db.prepare('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)').run(userId, productId, quantity);
      }
    }
    const rows = db.prepare(`
      SELECT c.product_id, c.quantity, p.name, p.price, p.cover
      FROM cart c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = ?
    `).all(userId);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.delete('/:productId', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM cart WHERE user_id = ? AND product_id = ?').run(req.session.userId, req.params.productId);
    if (result.changes === 0) return res.status(404).json({ error: true, message: 'Article non trouvé dans le panier' });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
