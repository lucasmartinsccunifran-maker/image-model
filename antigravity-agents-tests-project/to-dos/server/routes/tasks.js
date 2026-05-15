const express = require('express');
const router = express.Router();
const db = require('../db/database');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /api/tasks
router.get('/', (req, res) => {
  const { category, tag, priority, status } = req.query;
  let query = 'SELECT * FROM tasks WHERE user_id = ?';
  const params = [req.userId];

  if (category) {
    query += ' AND category_id = ?';
    params.push(category);
  }
  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  
  query += ' ORDER BY due_date ASC';
  
  const tasks = db.prepare(query).all(params);
  
  // Populate tags and subtasks for each task
  for (let task of tasks) {
    task.subtasks = db.prepare('SELECT * FROM subtasks WHERE task_id = ? ORDER BY position').all(task.id);
    task.tags = db.prepare(`
      SELECT t.* FROM tags t 
      JOIN task_tags tt ON t.id = tt.tag_id 
      WHERE tt.task_id = ?
    `).all(task.id);
  }

  res.json(tasks);
});

// POST /api/tasks
router.post('/', (req, res) => {
  const { title, description, category_id, priority, due_date, tags } = req.body;
  if (!title) return res.status(400).json({ error: 'Título é obrigatório.' });

  const stmt = db.prepare(`
    INSERT INTO tasks (user_id, title, description, category_id, priority, due_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  const info = stmt.run(req.userId, title, description, category_id || null, priority || 'medium', due_date || null);
  const taskId = info.lastInsertRowid;

  if (tags && Array.isArray(tags)) {
    const insertTag = db.prepare('INSERT INTO task_tags (task_id, tag_id) VALUES (?, ?)');
    tags.forEach(tagId => {
      try { insertTag.run(taskId, tagId); } catch(e) {} // ignore duplicates
    });
  }

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(taskId);
  res.json(task);
});

// PUT /api/tasks/:id
router.put('/:id', (req, res) => {
  const { title, description, category_id, priority, status, due_date } = req.body;
  
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  const completed_at = status === 'done' && task.status !== 'done' ? new Date().toISOString() : task.completed_at;

  const stmt = db.prepare(`
    UPDATE tasks 
    SET title = ?, description = ?, category_id = ?, priority = ?, status = ?, due_date = ?, completed_at = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  stmt.run(
    title || task.title, 
    description !== undefined ? description : task.description, 
    category_id !== undefined ? category_id : task.category_id, 
    priority || task.priority, 
    status || task.status, 
    due_date !== undefined ? due_date : task.due_date, 
    completed_at,
    task.id
  );

  res.json({ message: 'Tarefa atualizada com sucesso.' });
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  db.prepare('DELETE FROM tasks WHERE id = ?').run(task.id);
  res.json({ message: 'Tarefa deletada.' });
});

// POST /api/tasks/:id/subtasks
router.post('/:id/subtasks', (req, res) => {
  const { title } = req.body;
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  const count = db.prepare('SELECT COUNT(*) as c FROM subtasks WHERE task_id = ?').get(task.id).c;
  
  const info = db.prepare('INSERT INTO subtasks (task_id, title, position) VALUES (?, ?, ?)')
                 .run(task.id, title, count);
                 
  res.json({ id: info.lastInsertRowid, title, is_done: 0 });
});

// PUT /api/tasks/:id/subtasks/:sid
router.put('/:id/subtasks/:sid', (req, res) => {
  const { is_done, title } = req.body;
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  const subtask = db.prepare('SELECT * FROM subtasks WHERE id = ? AND task_id = ?').get(req.params.sid, task.id);
  if (!subtask) return res.status(404).json({ error: 'Subtarefa não encontrada.' });

  db.prepare('UPDATE subtasks SET is_done = ?, title = ? WHERE id = ?')
    .run(is_done !== undefined ? (is_done ? 1 : 0) : subtask.is_done, title || subtask.title, subtask.id);
    
  res.json({ message: 'Subtarefa atualizada.' });
});

// DELETE /api/tasks/:id/subtasks/:sid
router.delete('/:id/subtasks/:sid', (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  db.prepare('DELETE FROM subtasks WHERE id = ? AND task_id = ?').run(req.params.sid, task.id);
  res.json({ message: 'Subtarefa deletada.' });
});

module.exports = router;
