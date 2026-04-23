import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase, all, get, run } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// ==================== 题目 API ====================

// 获取所有题目（游戏用）
app.get('/api/questions', (req, res) => {
  try {
    const questions = all('SELECT id, main_title, sub_title, score, sort_order FROM questions ORDER BY sort_order');
    res.json({ questions });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// 题库管理 - 列表（含完整信息）
app.get('/api/admin/questions', (req, res) => {
  try {
    const questions = all('SELECT * FROM questions ORDER BY sort_order');
    res.json({ questions });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// 题库管理 - 新增
app.post('/api/admin/questions', (req, res) => {
  try {
    const { main_title, sub_title, score } = req.body;
    if (!main_title || !sub_title) return res.status(400).json({ error: '缺少必填字段' });
    const maxOrder = get('SELECT MAX(sort_order) as m FROM questions')?.m || 0;
    const result = run('INSERT INTO questions (main_title, sub_title, score, sort_order) VALUES (?, ?, ?, ?)',
      [main_title, sub_title, score || 20, maxOrder + 1]);
    res.json({ id: result.lastInsertRowid, main_title, sub_title, score: score || 20, sort_order: maxOrder + 1 });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// 题库管理 - 编辑
app.put('/api/admin/questions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { main_title, sub_title, score } = req.body;
    run('UPDATE questions SET main_title = ?, sub_title = ?, score = ? WHERE id = ?',
      [main_title, sub_title, score || 20, id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// 题库管理 - 删除
app.delete('/api/admin/questions/:id', (req, res) => {
  try {
    run('DELETE FROM questions WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// ==================== 答题提交 ====================

app.post('/api/submit', (req, res) => {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers)) return res.status(400).json({ error: '无效的答案格式' });

    // 获取配置：未作答默认行为
    const config = get("SELECT value FROM game_config WHERE key = 'unanswered_default'");
    const unansweredDefault = config?.value || 'not_completed';

    // 获取题目分数映射
    const allQuestions = all('SELECT id, score FROM questions');
    const scoreMap = {};
    allQuestions.forEach(q => { scoreMap[q.id] = q.score; });

    const totalGold = answers.reduce((sum, a) => {
      if (a.answer === 'yes') {
        return sum + (scoreMap[a.question_id] || 20) * 10000;
      }
      return sum;
    }, 0);

    const result = run('INSERT INTO submissions (answers, total_gold) VALUES (?, ?)',
      [JSON.stringify(answers), totalGold]);
    const submissionId = result.lastInsertRowid;

    answers.forEach(a => {
      if (a.custom && a.custom.trim()) {
        run('INSERT INTO custom_experiences (submission_id, question_id, content) VALUES (?, ?, ?)',
          [submissionId, a.question_id, a.custom.trim()]);
      }
    });

    const totalUsers = get('SELECT COUNT(*) as c FROM submissions').c;
    const usersBelow = get('SELECT COUNT(*) as c FROM submissions WHERE total_gold < ?', [totalGold]).c;
    const percentile = totalUsers > 0 ? Math.round((usersBelow / totalUsers) * 100 * 10) / 10 : 0;

    res.json({ total_gold: totalGold, submission_id: submissionId, percentile });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// ==================== 统计 ====================

app.get('/api/stats', (req, res) => {
  try {
    const totalUsers = get('SELECT COUNT(*) as c FROM submissions').c;
    const avgGold = get('SELECT AVG(total_gold) as avg FROM submissions').avg;
    res.json({ total_users: totalUsers || 0, avg_gold: Math.round(avgGold || 0) });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// ==================== 游戏配置 ====================

app.get('/api/config', (req, res) => {
  try {
    const configs = all('SELECT * FROM game_config');
    const configObj = {};
    configs.forEach(c => { configObj[c.key] = c.value; });
    res.json(configObj);
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

app.put('/api/config', (req, res) => {
  try {
    const entries = req.body;
    for (const [key, value] of Object.entries(entries)) {
      const existing = get('SELECT key FROM game_config WHERE key = ?', [key]);
      if (existing) {
        run('UPDATE game_config SET value = ? WHERE key = ?', [value, key]);
      } else {
        run('INSERT INTO game_config (key, value) VALUES (?, ?)', [key, value]);
      }
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// ==================== 致富广场评论 ====================

app.get('/api/comments', (req, res) => {
  try {
    const comments = all('SELECT * FROM comments ORDER BY created_at DESC');
    res.json({ comments });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

app.post('/api/comments', (req, res) => {
  try {
    const { nickname, content, gradient_bg } = req.body;
    if (!content || !content.trim()) return res.status(400).json({ error: '内容不能为空' });
    const result = run('INSERT INTO comments (nickname, content, likes, gradient_bg) VALUES (?, ?, 0, ?)',
      [nickname || '匿名富豪', content.trim(), gradient_bg || Math.floor(Math.random() * 8) + 1]);
    const comment = get('SELECT * FROM comments WHERE id = ?', [result.lastInsertRowid]);
    res.json(comment);
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

app.post('/api/comments/:id/like', (req, res) => {
  try {
    run('UPDATE comments SET likes = likes + 1 WHERE id = ?', [req.params.id]);
    const comment = get('SELECT * FROM comments WHERE id = ?', [req.params.id]);
    res.json(comment);
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

app.delete('/api/comments/:id', (req, res) => {
  try {
    run('DELETE FROM comments WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: '服务器错误' }); }
});

// ==================== 启动 ====================

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🏆 富贵生活体验指南 启动成功！`);
    console.log(`   http://localhost:${PORT}\n`);
  });
}).catch(err => {
  console.error('数据库初始化失败:', err);
  process.exit(1);
});