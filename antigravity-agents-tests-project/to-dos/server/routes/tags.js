const express = require('express');
const router = express.Router();
const db = require('../db/database');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /api/tags
router.get('/', (req, res) => {
  const tags = db.prepare('SELECT * FROM tags WHERE user_id = ?').all(req.userId);
  res.json(tags);
});

// POST /api/tags
router.post('/', (req, res) => {
  const { name, color } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório.' });

  const info = db.prepare('INSERT INTO tags (user_id, name, color) VALUES (?, ?, ?)')
                 .run(req.userId, name, color || '#5b8af0');
                 
  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(info.lastInsertRowid);
  res.json(tag);
});

module.exports = router;
