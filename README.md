# 🤖 AI Insight · AI 资讯与工具站

汇集 GitHub、GitLab、Codeberg、Gitee、SourceHut、OpenJiuwen、Skill Atlas 等 AI 源站的最新资讯，覆盖：

- 🎬 视频生成
- 🖼️ 图像生成
- 🤖 AI Agent
- 🧠 AI 大模型
- 📐 3D 生成
- 📚 AI 学习
- 🧩 AI 功能

每个模块下再细分子版块（Agent / AI 大模型 / Skill / 插件 / MCP / 微调 / 推理 / 课程 / 论文 等），
资讯包含简短标题 + 简介 + 原文链接（点击直达）。

## 本地运行

```bash
cd ai-insight
# 任意静态服务器
python -m http.server 8000
# 或
npx serve .
```

打开 http://localhost:8000

## 免费部署（任选其一）

### 方式一：GitHub Pages（推荐，完全免费）

1. 在 GitHub 新建仓库（如 `ai-insight`），将本目录内容 push 进去（包含 `index.html`、`styles.css`、`data.js`、`app.js`）。
2. 仓库 Settings → Pages → Source 选择 `main` / `master` 分支的 ` / (root)`。
3. 保存后等待 1-2 分钟，访问 `https://<你的用户名>.github.io/ai-insight/`。

### 方式二：Netlify Drop（最快）

1. 打开 <https://app.netlify.com/drop>
2. 将 `ai-insight` 文件夹拖入浏览器窗口。
3. 立即获得免费 HTTPS 静态地址。

### 方式三：Vercel

1. 安装 Vercel CLI：`npm i -g vercel`
2. 在项目目录执行 `vercel --prod`，按提示登录后部署。

### 方式四：Cloudflare Pages（免费，推荐）

1. 将本项目推送到 GitHub 仓库（或直接在 Cloudflare 关联）。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 选择 GitHub 仓库和分支（如 `main`）。
4. 构建设置：
   - Framework preset: **None**
   - Build command: 留空
   - Build output directory: `/`（或项目根目录）
5. 点击 **Save and Deploy**，等待部署完成，即可获得免费静态地址 `https://<project>.pages.dev`。

也可以使用 Wrangler CLI：
```bash
npm i -g @cloudflare/wrangler
npx wrangler login
npx wrangler pages publish ./ --project-name ai-insight
```

## 网站功能

- 🔎 信息来源筛选：GitHub / GitLab / Codeberg / Gitee / SourceHut / OpenJiuwen / Skill Atlas
- 🧩 7 大 AI 功能模块 → 子版块（如 Agent、AI 大模型、Skill、插件、MCP）→ AI 资讯卡片
- 🔍 关键词搜索（模块 / 子版块 / 标题 / 简介 / 来源）
- ↗ 点击资讯卡片直达 GitHub / GitLab 等开源项目原文
