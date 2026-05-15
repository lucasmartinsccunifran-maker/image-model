const express = require('express');
const router = express.Router();
const db = require('../db/database');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /api/stats
router.get('/', (req, res) => {
  const userId = req.userId;
  
  // Total
  const total = db.prepare('SELECT COUNT(*) as c FROM tasks WHERE user_id = ?').get(userId).c;
  
  // Completed Today
  const completedToday = db.prepare(`
    SELECT COUNT(*) as c FROM tasks 
    WHERE user_id = ? AND status = 'done' AND date(completed_at) = date('now')
  `).get(userId).c;
  
  // Overdue
  const overdue = db.prepare(`
    SELECT COUNT(*) as c FROM tasks 
    WHERE user_id = ? AND status != 'done' AND due_date < datetime('now')
  `).get(userId).c;
  
  // Due this week
  const dueThisWeek = db.prepare(`
    SELECT COUNT(*) as c FROM tasks 
    WHERE user_id = ? AND status != 'done' AND due_date BETWEEN datetime('now') AND datetime('now', '+7 days')
  `).get(userId).c;
  
  // By Priority
  const urgent = db.prepare(`SELECT COUNT(*) as c FROM tasks WHERE user_id = ? AND priority = 'urgent' AND status != 'done'`).get(userId).c;
  const medium = db.prepare(`SELECT COUNT(*) as c FROM tasks WHERE user_id = ? AND priority = 'medium' AND status != 'done'`).get(userId).c;
  const low = db.prepare(`SELECT COUNT(*) as c FROM tasks WHERE user_id = ? AND priority = 'low' AND status != 'done'`).get(userId).c;
  
  // Productivity week (last 7 days completed tasks)
  const productivityWeek = [];
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    const count = db.prepare(`
      SELECT COUNT(*) as c FROM tasks 
      WHERE user_id = ? AND status = 'done' AND date(completed_at) = ?
    `).get(userId, dateStr).c;
    
    productivityWeek.push({
      day: days[d.getDay()],
      completed: count
    });
  }

  res.json({
    total,
    completedToday,
    overdue,
    dueThisWeek,
    byPriority: { urgent, medium, low },
    productivityWeek
  });
});

module.exports = router;
