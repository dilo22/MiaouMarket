const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { db } = require('../db');
const { requireAuth } = require('../middleware/auth');

const SALT_ROUNDS = 10;

function toUser(row) {
  if (!row) return null;
  const { password_hash, ...rest } = row;
  return rest;
}

router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT id, name, email, created_at FROM users ORDER BY id').all();
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: true, message: 'Nom, email et mot de passe sont requis' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: true, message: 'Le mot de passe doit contenir au moins 6 caractères' });
    }
    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
    const stmt = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
    stmt.run(name, email.trim().toLowerCase(), password_hash);
    const row = db.prepare('SELECT * FROM users WHERE id = last_insert_rowid()').get();
    req.session.userId = row.id;
    req.session.user = toUser(row);
    res.status(201).json({ message: 'Compte créé', user: toUser(row) });
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({ error: true, message: 'Un compte existe déjà avec cet email' });
    }
    next(e);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: true, message: 'Email et mot de passe sont requis' });
    }
    const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim().toLowerCase());
    if (!row) {
      return res.status(401).json({ error: true, message: 'Email ou mot de passe incorrect' });
    }
    const ok = await bcrypt.compare(password, row.password_hash);
    if (!ok) {
      return res.status(401).json({ error: true, message: 'Email ou mot de passe incorrect' });
    }
    req.session.userId = row.id;
    req.session.user = toUser(row);
    res.json({ message: 'Connexion réussie', user: toUser(row) });
  } catch (e) {
    next(e);
  }
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.json({ message: 'Déconnexion réussie' });
  });
});

router.get('/me', requireAuth, (req, res, next) => {
  try {
    const row = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(req.session.userId);
    if (!row) return res.status(404).json({ error: true, message: 'Utilisateur non trouvé' });
    res.json(row);
  } catch (e) {
    next(e);
  }
});

router.patch('/me', requireAuth, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userId = req.session.userId;
    const current = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!current) return res.status(404).json({ error: true, message: 'Utilisateur non trouvé' });

    let newName = current.name;
    let newEmail = current.email;
    let newHash = current.password_hash;

    if (name != null && String(name).trim()) newName = String(name).trim();
    if (email != null && String(email).trim()) {
      newEmail = String(email).trim().toLowerCase();
      const existing = db.prepare('SELECT id FROM users WHERE email = ? AND id != ?').get(newEmail, userId);
      if (existing) return res.status(409).json({ error: true, message: 'Cet email est déjà utilisé' });
    }
    if (password != null && String(password).length >= 6) {
      newHash = await bcrypt.hash(password, SALT_ROUNDS);
    }

    db.prepare('UPDATE users SET name = ?, email = ?, password_hash = ? WHERE id = ?').run(newName, newEmail, newHash, userId);
    const row = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(userId);
    res.json(row);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
