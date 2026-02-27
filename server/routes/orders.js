const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { requireAuth } = require('../middleware/auth');
const crypto = require('crypto');

router.use(requireAuth);

function orderId() {
  return crypto.randomBytes(8).toString('hex');
}

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare(`
      SELECT id, status, total, shipping_address_id, created_at
      FROM orders WHERE user_id = ? ORDER BY created_at DESC
    `).all(req.session.userId);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(req.params.id, req.session.userId);
    if (!order) return res.status(404).json({ error: true, message: 'Commande non trouvée' });
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    const address = order.shipping_address_id
      ? db.prepare('SELECT * FROM addresses WHERE id = ? AND user_id = ?').get(order.shipping_address_id, req.session.userId)
      : null;
    res.json({ ...order, items, address: address || null });
  } catch (e) {
    next(e);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { shipping_address_id } = req.body;
    const userId = req.session.userId;
    const cartRows = db.prepare(`
      SELECT c.product_id, c.quantity, p.name, p.price
      FROM cart c
      JOIN products p ON p.id = c.product_id
      WHERE c.user_id = ?
    `).all(userId);
    if (cartRows.length === 0) {
      return res.status(400).json({ error: true, message: 'Le panier est vide' });
    }
    if (shipping_address_id) {
      const addr = db.prepare('SELECT id FROM addresses WHERE id = ? AND user_id = ?').get(shipping_address_id, userId);
      if (!addr) return res.status(400).json({ error: true, message: 'Adresse invalide' });
    }
    const total = cartRows.reduce((s, r) => s + r.price * r.quantity, 0);
    const id = orderId();
    db.prepare('INSERT INTO orders (id, user_id, status, total, shipping_address_id) VALUES (?, ?, ?, ?, ?)').run(
      id, userId, 'pending', total, shipping_address_id || null
    );
    const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)');
    for (const r of cartRows) {
      insertItem.run(id, r.product_id, r.name, r.price, r.quantity);
    }
    db.prepare('DELETE FROM cart WHERE user_id = ?').run(userId);
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(id);
    res.status(201).json({ ...order, items });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
