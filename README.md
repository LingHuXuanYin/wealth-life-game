# 💰 富贵生活体验指南

> 普通人如何假装很有钱？我们买不起豪车别墅，但可以用巧妙的方式获得短暂的豪华体验。

一款趣味互动 Web 应用，测试你体验过多少次"豪门生活"。从高铁商务座到直升机观光，看看你的富贵指数有多高！

---

## 📋 目录

- [项目功能](#-项目功能)
- [项目架构](#-项目架构)
- [技术栈](#-技术栈)
- [项目操作手册](#-项目操作手册)
  - [环境要求](#环境要求)
  - [安装与启动](#安装与启动)
  - [游戏玩法](#游戏玩法)
  - [题库管理](#题库管理)
  - [游戏配置](#游戏配置)
  - [致富广场](#致富广场)
  - [构建与部署](#构建与部署)

---

## ✨ 项目功能

### 🎮 核心游戏

- **12 道趣味题目**：涵盖高铁商务座、米其林三星、头等舱飞行、游艇出海等体验
- **选择式答题**：每题选"是"或"否"，选"是"获得对应万金
- **自定义体验**：选"是"后可补充自己的体验方式
- **实时进度条**：顶部显示答题进度

### 📊 结果展示

- **富贵指数**：数字动画展示总财富值
- **奢侈/节俭统计**：可视化你的消费倾向
- **等级评定**：根据分数分为四个等级
  - 0 万金 → 穷但快乐着
  - 1-60 万金 → 小资玩家
  - 61-140 万金 → 豪门体验家
  - 141+ 万金 → 人上人
- **百分位排名**：展示你超过了百分之多少的用户
- **分享功能**：一键复制结果文本或调用系统分享

### 🔧 后台管理

- **题库管理**：新增、编辑、删除题目（支持自定义分数）
- **游戏配置**：设置未作答题目的处理方式（必须全答 / 允许跳过）

### 💬 致富广场

- **发帖评论**：分享你的富贵体验
- **随机渐变色卡片**：8 种渐变色随机分配，瀑布流布局
- **点赞互动**：为别人的体验点赞
- **评论管理**：删除评论

---

## 🏗️ 项目架构

```
wealth-life-game/
├── server.js                  # Express 后端服务（API + 静态文件托管）
├── database.js                # sql.js 数据库初始化与操作封装
├── vite.config.js             # Vite 构建配置 + API 代理
├── package.json               # 项目依赖（ESM 模式）
│
├── data/
│   └── wealth.db              # SQLite 数据库文件（自动创建）
│
├── dist/                      # 构建产物（git 忽略）
├── public/
│   └── index.html             # Vite 入口 HTML
│
└── src/
    ├── main.js                # Vue 应用入口（创建 app + Pinia + Router）
    ├── App.vue                # 根组件（导航栏 + 路由视图 + Toast + 页面过渡动画）
    │
    ├── router/
    │   └── index.js           # 路由配置（4 个页面）
    │
    ├── stores/
    │   └── gameStore.js       # Pinia 全局状态管理
    │
    ├── composables/
    │   └── useToast.js        # Toast 通知组合式函数
    │
    ├── styles/
    │   └── main.css           # 全局样式（Tailwind + CSS 变量 + 组件样式）
    │
    ├── views/
    │   ├── GameView.vue       # 游戏主页面（欢迎/答题/结果三步切换）
    │   ├── AdminView.vue      # 题库管理页面
    │   ├── ConfigView.vue     # 游戏配置页面
    │   └── PlazaView.vue      # 致富广场页面
    │
    └── components/
        ├── AppNavbar.vue      # 顶部导航栏
        ├── ToastContainer.vue # Toast 通知容器
        │
        ├── game/
        │   ├── GameWelcome.vue   # 游戏欢迎页
        │   ├── GameQuiz.vue      # 答题页面
        │   ├── GameResult.vue    # 结果展示页
        │   └── QuestionCard.vue  # 单个题目卡片
        │
        ├── admin/
        │   └── QuestionModal.vue # 题目编辑弹窗
        │
        └── plaza/
            └── (StickyNoteCard 内联于 PlazaView)
```

### 数据流

```
用户操作 → Vue 组件 → Pinia Store → fetch API → Express 路由 → sql.js 数据库
                                                                    ↓
用户界面 ← Vue 响应式更新 ← Store 状态更新 ← JSON 响应 ← SQL 查询结果
```

### 数据库表结构

| 表名 | 用途 | 关键字段 |
|------|------|---------|
| `questions` | 题库 | id, main_title, sub_title, score, sort_order |
| `submissions` | 答题记录 | id, answers (JSON), total_gold, created_at |
| `custom_experiences` | 自定义体验 | id, submission_id, question_id, content |
| `game_config` | 游戏配置 | key, value |
| `comments` | 广场评论 | id, nickname, content, likes, gradient_bg, created_at |

### API 路由

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/questions` | 获取题目列表（游戏用，不含完整信息） |
| GET | `/api/admin/questions` | 获取完整题目列表（管理用） |
| POST | `/api/admin/questions` | 新增题目 |
| PUT | `/api/admin/questions/:id` | 编辑题目 |
| DELETE | `/api/admin/questions/:id` | 删除题目 |
| POST | `/api/submit` | 提交答题结果 |
| GET | `/api/stats` | 获取统计信息 |
| GET | `/api/config` | 获取游戏配置 |
| PUT | `/api/config` | 更新游戏配置 |
| GET | `/api/comments` | 获取评论列表 |
| POST | `/api/comments` | 发表评论 |
| POST | `/api/comments/:id/like` | 点赞评论 |
| DELETE | `/api/comments/:id` | 删除评论 |

---

## 🛠️ 技术栈

### 前端

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue 3 | ^3.4 | 核心框架（Composition API + `<script setup>`） |
| Vue Router | ^4.2 | 页面路由 |
| Pinia | ^2.1 | 全局状态管理 |
| Tailwind CSS | v4 | 原子化 CSS（@tailwindcss/vite 插件） |
| Vite | ^5.0 | 构建工具 + 开发服务器 |

### 后端

| 技术 | 版本 | 用途 |
|------|------|------|
| Express | ^4.18 | HTTP 服务 + API 路由 |
| sql.js | ^1.10 | 纯 JS 实现的 SQLite（无需原生编译） |
| CORS | ^2.8 | 跨域支持 |

### 设计特色

- **暗金主题**：深色背景 + 金色强调色，营造奢华氛围
- **字体搭配**：Cinzel（标题）+ Playfair Display（数字）+ Nunito Sans（正文）
- **8 种渐变色便签**：黄/粉/蓝/绿/紫/橙/青/玫瑰
- **页面过渡动画**：路由切换淡入淡出 + 位移效果
- **数字递增动画**：结果页财富值从 0 递增到目标值

---

## 📖 项目操作手册

### 环境要求

- **Node.js** 18+ （推荐 20+）
- **npm** 9+（随 Node.js 一起安装）
- **Python 3.6+**（sql.js 无需额外原生依赖）

### 安装与启动

#### 1. 克隆项目

```bash
git clone <仓库地址>
cd wealth-life-game
```

#### 2. 安装依赖

```bash
npm install
```

#### 3. 开发模式（前后端分离）

打开两个终端窗口：

**终端 1 — 启动后端**：

```bash
npm start
# 输出：🏆 富贵生活体验指南 启动成功！ http://localhost:3000
```

**终端 2 — 启动前端开发服务器**：

```bash
npm run dev
# 输出：VITE v5.x.x  ready in xxx ms → http://localhost:5173
```

开发模式下，Vite 开发服务器（5173 端口）会自动将 `/api` 请求代理到后端（3000 端口）。

> ⚠️ 开发时请访问 `http://localhost:5173`，而非 3000 端口（3000 端口仅服务构建产物）。

#### 4. 生产模式（构建后运行）

```bash
# 构建前端
npm run build

# 启动服务（自动托管 dist/ 目录）
npm start
# 访问 http://localhost:3000
```

### 游戏玩法

1. 打开首页，点击 **「开始测试」** 按钮
2. 逐题选择 **「✓ 是」** 或 **「✗ 否」**
   - 选"是"：获得该题对应万金，可点击"+ 补充我的体验方式"填写自定义内容
   - 选"否"：不加分
3. 答完所有题目后，点击底部 **「查看结果」** 按钮
4. 查看你的富贵指数、等级评定和百分位排名
5. 可选择 **「重新测试」** 或 **「分享结果」**

> 💡 如果管理员配置了"允许跳过题目"，则无需全部作答即可提交。

### 题库管理

1. 点击导航栏 **「题库管理」** 进入管理页面
2. **新增题目**：点击右上角「+ 新增题目」按钮
   - 填写主标题（如：高铁豪华商务座）
   - 填写副标题（如：用12306积分坐了15分钟的高铁，并吃了商务餐）
   - 设置分数（万金，默认 20）
3. **编辑题目**：点击题目右侧的 ✏️ 图标
4. **删除题目**：点击题目右侧的 🗑️ 图标，确认后删除

### 游戏配置

1. 点击导航栏 **「游戏配置」** 进入配置页面
2. 设置 **未作答题目处理方式**：
   - **视为未完成**：玩家必须回答所有题目才能提交结果
   - **默认为"否"**：允许跳过题目，未答题目自动按"否"处理
3. 点击 **「保存配置」** 按钮

### 致富广场

1. 点击导航栏 **「致富广场」** 进入社区页面
2. **发表评论**：
   - 输入昵称（可选，默认"匿名富豪"）
   - 输入内容（必填，最多 200 字）
   - 点击「发表」按钮，评论自动获得随机渐变色背景
3. **点赞**：点击评论底部的 ♥ 按钮
4. **删除评论**：点击评论右上角的「删除」链接

### 构建与部署

#### 构建

```bash
npm run build
```

构建产物输出到 `dist/` 目录，由 Express 静态托管。

#### 部署

项目为单服务器架构，只需将整个项目部署到服务器上：

```bash
# 1. 安装依赖
npm install --production

# 2. 构建前端
npm run build

# 3. 启动服务
npm start
```

#### 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `PORT` | 3000 | 服务监听端口 |

#### 数据持久化

数据库文件位于 `data/wealth.db`，为 SQLite 格式。备份时只需复制该文件即可。

> ⚠️ 首次启动会自动创建数据库并写入 12 条种子题目数据。

---

## 📜 版本历史

| 版本 | 说明 |
|------|------|
| v1.0 | 纯 HTML + Node.js + sql.js 版本 |
| v2.0 | Vue 3 重构 — Composition API + Pinia + Vue Router + Tailwind v4 |
| v2.1 | 致富广场渐变色卡片功能 + 修复页面不可见 bug |

---

## 📄 License

MIT
