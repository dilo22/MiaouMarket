const express = require('express');
const router = express.Router();
const { db } = require('../db');

function parseJsonField(val) {
  if (val == null || val === '') return undefined;
  try {
    return typeof val === 'string' ? JSON.parse(val) : val;
  } catch {
    return val;
  }
}

function toProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    cover: row.cover ?? undefined,
    shortDesc: row.shortDesc ?? undefined,
    longDesc: parseJsonField(row.longDesc),
    images: parseJsonField(row.images),
    specs: parseJsonField(row.specs),
    inBox: parseJsonField(row.inBox),
  };
}

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM products ORDER BY name').all();
    res.json(rows.map(toProduct));
  } catch (e) {
    next(e);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: true, message: 'Produit non trouvé' });
    res.json(toProduct(row));
  } catch (e) {
    next(e);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { id, name, price, cover, shortDesc, longDesc, images, specs, inBox } = req.body;
    if (!id || !name || price == null) {
      return res.status(400).json({ error: true, message: 'id, name et price sont requis' });
    }
    const stmt = db.prepare(`
      INSERT INTO products (id, name, price, cover, shortDesc, longDesc, images, specs, inBox)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      id,
      name,
      Number(price),
      cover ?? null,
      shortDesc ?? null,
      typeof longDesc === 'string' ? longDesc : (longDesc != null ? JSON.stringify(longDesc) : null),
      typeof images === 'string' ? images : (images != null ? JSON.stringify(images) : null),
      typeof specs === 'string' ? specs : (specs != null ? JSON.stringify(specs) : null),
      typeof inBox === 'string' ? inBox : (inBox != null ? JSON.stringify(inBox) : null)
    );
    res.status(201).json(toProduct(db.prepare('SELECT * FROM products WHERE id = ?').get(id)));
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT_PRIMARYKEY') {
      return res.status(409).json({ error: true, message: 'Un produit avec cet id existe déjà' });
    }
    next(e);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const { name, price, cover, shortDesc, longDesc, images, specs, inBox } = req.body;
    const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ error: true, message: 'Produit non trouvé' });
    if (!name || price == null) {
      return res.status(400).json({ error: true, message: 'name et price sont requis' });
    }
    const stmt = db.prepare(`
      UPDATE products SET name = ?, price = ?, cover = ?, shortDesc = ?, longDesc = ?, images = ?, specs = ?, inBox = ?
      WHERE id = ?
    `);
    stmt.run(
      name,
      Number(price),
      cover ?? null,
      shortDesc ?? null,
      typeof longDesc === 'string' ? longDesc : (longDesc != null ? JSON.stringify(longDesc) : null),
      typeof images === 'string' ? images : (images != null ? JSON.stringify(images) : null),
      typeof specs === 'string' ? specs : (specs != null ? JSON.stringify(specs) : null),
      typeof inBox === 'string' ? inBox : (inBox != null ? JSON.stringify(inBox) : null),
      req.params.id
    );
    res.json(toProduct(db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)));
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const result = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: true, message: 'Produit non trouvé' });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
