const express = require('express');
const router = express.Router();
const db = require('../db/database');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /api/categories
router.get('/', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories WHERE user_id = ?').all(req.userId);
  res.json(categories);
});

// POST /api/categories
router.post('/', (req, res) => {
  const { name, color, icon } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório.' });

  const info = db.prepare('INSERT INTO categories (user_id, name, color, icon) VALUES (?, ?, ?, ?)')
                 .run(req.userId, name, color || '#5b8af0', icon || 'folder');
                 
  const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(info.lastInsertRowid);
  res.json(category);
});

module.exports = router;
