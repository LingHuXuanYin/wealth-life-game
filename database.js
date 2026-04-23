const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'wealth.db');

let db = null;

async function initDatabase() {
  const SQL = await initSqlJs();
  
  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }
  
  // 题目表
  db.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      main_title TEXT NOT NULL,
      sub_title TEXT NOT NULL,
      score INTEGER DEFAULT 20,
      sort_order INTEGER DEFAULT 0
    )
  `);

  // 如果已存在表但没有 score 字段，尝试添加
  try { db.run('ALTER TABLE questions ADD COLUMN score INTEGER DEFAULT 20'); } catch(e) {}

  // 答题记录表
  db.run(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      answers TEXT NOT NULL,
      total_gold INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 自定义体验表
  db.run(`
    CREATE TABLE IF NOT EXISTS custom_experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      submission_id INTEGER,
      question_id INTEGER,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 游戏配置表
  db.run(`
    CREATE TABLE IF NOT EXISTS game_config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);

  // 致富广场评论表
  db.run(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nickname TEXT DEFAULT '',
      content TEXT NOT NULL,
      likes INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 种子数据
  const result = db.exec('SELECT COUNT(*) as c FROM questions');
  const count = result.length > 0 ? result[0].values[0][0] : 0;
  
  if (count === 0) {
    const seedQuestions = [
      { main_title: '高铁豪华商务座', sub_title: '用12306积分坐了15分钟的高铁，并吃了商务餐', score: 20 },
      { main_title: '米其林三星体验', sub_title: '攒了三个月工资，就为了吃一顿米其林三星', score: 20 },
      { main_title: '头等舱飞行', sub_title: '用里程积分或升舱换了一次头等舱，躺平14小时', score: 20 },
      { main_title: '五星级酒店下午茶', sub_title: '在五星级酒店大堂喝了个下午茶，装作很忙碌的样子', score: 20 },
      { main_title: '豪华跑车试驾', sub_title: '去4S店试驾了保时捷/法拉利，销售比我还紧张', score: 20 },
      { main_title: '高尔夫球练习场', sub_title: '在练习场打了200颗球，感觉自己就是豪门', score: 20 },
      { main_title: '游艇出海体验', sub_title: '通过平台租了一次游艇出海，朋友圈点赞破百', score: 20 },
      { main_title: '私人影院包场', sub_title: '一个人包场看了电影，散场后保洁阿姨陪你聊天', score: 20 },
      { main_title: '直升机观光', sub_title: '坐了一次城市直升机观光，从上帝视角看熟悉的城市', score: 20 },
      { main_title: '奢侈品店逛了一圈', sub_title: '走进爱马仕/Chanel什么都没买，但拍了照片', score: 20 },
      { main_title: '商务舱候机室', sub_title: '用龙腾卡/PP卡进了商务舱候机室，吃撑了才登机', score: 20 },
      { main_title: '帆船体验课', sub_title: '花800块学了一节帆船课，教练说你天赋异禀', score: 20 },
    ];
    
    seedQuestions.forEach((q, i) => {
      db.run('INSERT INTO questions (main_title, sub_title, score, sort_order) VALUES (?, ?, ?, ?)', 
        [q.main_title, q.sub_title, q.score, i + 1]);
    });
    
    console.log(`✓ 种子数据已写入 ${seedQuestions.length} 道题目`);
  }

  // 默认配置
  const configCount = db.exec('SELECT COUNT(*) as c FROM game_config');
  const cc = configCount.length > 0 ? configCount[0].values[0][0] : 0;
  if (cc === 0) {
    db.run("INSERT INTO game_config (key, value) VALUES ('unanswered_default', 'not_completed')");
    console.log('✓ 默认配置已写入');
  }

  save();
  return db;
}

function save() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

function getDb() { return db; }

function all(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const results = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

function get(sql, params = []) {
  const rows = all(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

function run(sql, params = []) {
  db.run(sql, params);
  const result = db.exec('SELECT last_insert_rowid() as id');
  const lastId = result[0].values[0][0];
  save();
  return { lastInsertRowid: lastId };
}

module.exports = { initDatabase, getDb, save, all, get, run };