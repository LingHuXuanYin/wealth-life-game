# 富贵生活体验指南 — 交互答题测试游戏

## 1. Concept & Vision

**"假装有钱，但要有格调。"**

一个披着豪门外衣的答题游戏。我们不是真的在测财富，而是在测"谁更会花式体验生活"。调性要奢华但不能油腻，高端但接地气。用户玩完之后会发朋友圈说"我居然这么富"。

页面整体呈现"低调的奢华感"——深色背景、香槟金点缀、流畅动效、考究的排版。三个页面：欢迎页 → 答题页 → 结果页。

## 2. Design Language

### Aesthetic Direction
**"Midnight Gold" — 深夜豪门的派对感**

深墨色背景 + 流动香槟金线条，金箔质感点缀，不是暴发户式的金色，而是Old Money的克制优雅。

### Color Palette
```
--bg-deep:       #0D0D12   (主背景，深墨黑)
--bg-card:       #1A1A24   (卡片背景)
--bg-card-hover: #242432   (卡片悬浮)
--gold-primary:  #C9A84C   (香槟金主色)
--gold-light:   #E8D5A3   (淡金色，高亮)
--gold-glow:    rgba(201,168,76,0.25) (金色光晕)
--text-primary: #F5F0E8   (象牙白主文字)
--text-muted:   #8A8A9A   (灰调次要文字)
--accent-yes:   #4ADE80   (选"是"——翡翠绿)
--accent-no:    #F87171   (选"否"——珊瑚红)
--border-subtle: rgba(201,168,76,0.15) (微妙金色边框)
```

### Typography
- **Display/Titles**: `Cinzel` (衬线古典，豪门感) — Google Fonts
- **Body/UI**: `Nunito Sans` (圆润友好，阅读舒适) — Google Fonts
- **Numbers/Gold**: `Playfair Display` (优雅数字) — Google Fonts

### Spatial System
- 卡片圆角: 16px
- 间距基数: 8px (0.5rem)
- 大量负空间，营造呼吸感
- 答题网格: 2列（桌面）/ 1列（移动端）

### Motion Philosophy
- 页面切换: 淡入淡出 + 轻微上移 (400ms ease-out)
- 卡片入场: 逐个 stagger 延迟 (80ms 间隔)，从下方浮入
- 金币滚动: 数字滚动动画，累积感强
- 悬浮反馈: 卡片轻微上浮 + 金色光晕扩散
- 选择动画: 选中项有脉冲金光效果

### Visual Assets
- **图标**: Lucide Icons (stroke-based)
- **装饰**: 金色圆环、斜线纹理、渐变光晕
- **背景**: 深色渐变 + 细微噪点纹理
- **无图片依赖**: 所有视觉通过 CSS/SVG 实现

## 3. Layout & Structure

### 三页面结构

#### Page 0 — 欢迎页
```
[全屏深色背景 + 金色流动线条动画]
[巨大标题: 富贵生活体验指南]
[副标题: 你，体验过多少次豪门生活？]
[金色装饰分隔线]
[简介文字: 普通人如何假装很有钱？]
[网格预览 3 个示例题目]
[底部: 开始测试 按钮 → 金光脉冲动画]
```

#### Page 1 — 答题页
```
[顶部进度条: 金色填充动画]
[题目卡片网格: 2列]
  [每张卡片内容:]
    - 题号标签 (金色)
    - 主标题
    - 副标题（灰色小字）
    - 两按钮: "是" (翡翠绿) / "否" (珊瑚红)
    - 自定义输入框 (收起/展开，点击后展开)
    - 该题得分（金币图标 + 数字，选是时出现）
[底部: 查看结果按钮（浮动固定）]
```

#### Page 2 — 结果页
```
[金币滚动动画区]
  [大号金色数字: 总金币数]
  [标签: 你的富贵指数]
[等级文案 + 描述]
[对比数据: 超过 XX% 的用户]
[我的自定义体验 列表]
[分享按钮 / 重新测试]
```

### 响应式
- Desktop (≥1024px): 2列网格，侧边距 64px
- Tablet (768-1023px): 2列网格，侧边距 32px
- Mobile (<768px): 1列网格，全宽 padding 16px

## 4. Features & Interactions

### 核心流程
1. **进入欢迎页** → 查看游戏说明和示例题目 → 点击"开始测试"
2. **答题流程** → 浏览所有题目 → 每题选"是/否" → 可补充自定义体验 → 提交
3. **结果展示** → 金币累加动画 → 等级展示 → 超出百分比 → 自定义列表

### 题目行为
- 选择"是": 得分 +20万金，卡片变金色高亮，显示自定义输入框
- 选择"否": 不得分，灰色暗淡状态，无自定义输入
- 自定义输入: 点击展开textarea，字数限制200字
- 未选: 按钮灰态，不可提交

### 提交行为
- 页面底部浮动"查看结果"按钮，选完所有题后激活
- 点击后 POST 到后端，返回结果页

### 错误处理
- 未完成所有题目: 滚动到第一个未选题目，卡片抖动
- 网络错误: Toast 提示，可重试
- 后端崩溃: 展示友好错误页

### 边界状态
- 0 金: "穷但快乐着"
- 20-60 万金: "小资玩家"
- 80-140 万金: "豪门体验家"
- 160 万金+: "人上人"

## 5. Component Inventory

### GoldButton (主要CTA)
- 默认: 金色渐变背景，黑色文字
- Hover: 光晕扩散，微微上浮
- Active: 按下缩小效果
- Disabled: 灰色，无交互

### QuestionCard (答题卡片)
- 默认: 深色背景，细微金色边框
- Hover: 边框亮度提升
- Selected Yes: 翡翠绿左边框，金色光晕背景
- Selected No: 珊瑚红左边框，暗淡背景
- Answered: 在右上角显示金币数字

### Yes/No Toggle Buttons
- 否 (默认): 灰色边框，透明背景
- 否 (Hover): 珊瑚红边框微亮
- 是 (默认): 灰色边框
- 是 (Hover): 翡翠绿边框微亮
- Selected: 填满对应颜色，图标亮起

### GoldCounter (结果页金币展示)
- 数字从0滚动到目标值（1.5s缓动）
- 金色光晕扩散效果
- 后缀"万金"淡入

### ProgressBar (顶部进度)
- 金色填充，宽度 = 已完成/总数 * 100%
- 平滑过渡，无跳跃

### CustomInput (自定义输入)
- 默认隐藏
- 点击"补充我的体验"展开
- Textarea: 深色背景，金色聚焦边框
- 200字限制，实时显示字数

### Toast Notification
- 右上角弹出
- 成功: 翡翠绿边框
- 错误: 珊瑚红边框
- 3秒自动消失

## 6. Technical Approach

### 前端
- 单 HTML 文件，Tailwind CSS (CDN)
- Vanilla JS，无框架
- Google Fonts (Cinzel, Nunito Sans, Playfair Display)
- Lucide Icons (CDN)

### 后端
- **Node.js + Express**
- **SQLite** (better-sqlite3)
- 两个主要接口：
  1. `GET /api/questions` — 获取所有题目
  2. `POST /api/submit` — 提交答题结果
  3. `GET /api/stats` — 获取统计数据
- CORS 支持本地开发

### 数据库 Schema

```sql
-- 题目表
CREATE TABLE questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  main_title TEXT NOT NULL,      -- 主标题
  sub_title TEXT NOT NULL,       -- 副标题
  sort_order INTEGER DEFAULT 0,   -- 排序
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 答题记录表
CREATE TABLE submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  answers JSON NOT NULL,         -- [{"question_id": 1, "answer": "yes", "custom": "..."}]
  total_gold INTEGER NOT NULL,   -- 总金币数
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 自定义体验表
CREATE TABLE custom_experiences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  submission_id INTEGER REFERENCES submissions(id),
  question_id INTEGER REFERENCES questions(id),
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### API 详情

#### `GET /api/questions`
```json
Response 200:
{
  "questions": [
    { "id": 1, "main_title": "高铁豪华商务座", "sub_title": "用12306积分坐了15分钟的高铁并吃了高铁商务餐" },
    ...
  ]
}
```

#### `POST /api/submit`
```json
Request:
{
  "answers": [
    { "question_id": 1, "answer": "yes", "custom": "我还用积分换了头等舱休息室" },
    { "question_id": 2, "answer": "no", "custom": "" }
  ]
}

Response 200:
{
  "total_gold": 400000,
  "submission_id": 123,
  "percentile": 72.5
}
```

#### `GET /api/stats`
```json
Response 200:
{
  "total_users": 12580,
  "gold_distribution": { "0": 1200, "200000": 3400, ... }
}
```

### 项目目录结构
```
wealth-life-game/
├── SPEC.md
├── package.json
├── server.js              # Express 后端
├── database.js            # SQLite 初始化
├── public/
│   ├── index.html         # 主页面（所有三页）
│   ├── styles.css         # 额外样式（可选，已内联）
│   └── app.js             # 前端逻辑
└── data/
    └── wealth.db          # SQLite 数据库文件
```

### 题目种子数据（初始）
预设 8 道题，覆盖不同生活体验维度：
1. 高铁豪华商务座
2. 米其林餐厅体验
3. 头等舱飞行
4. 五星级酒店
5. 豪华跑车试驾
6. 高尔夫球练习场
7. 游艇出海体验
8. 私人影院包场