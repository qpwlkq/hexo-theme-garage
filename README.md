![hexo-theme-garage 首屏截图](screenshots/hero.png)

# hexo-theme-garage

发布会式的个人主页主题 — 给博客一个"车库"的气质。

**Demo：** https://qpwlkq.github.io/hexo-theme-garage  
**Live showcase：** 即将上线（作者个人站）

---

## 特性

- **发布会式四幕 Landing**：英雄区（Hero）逐行动画 → 作品展示台（Experiments）→ 文字实验记录 → 联系收尾幕，完整叙事节奏
- **自适应菜单栏**：透明起步，滚动后渐变深色毛玻璃；与白色区域重叠时自动切换白毛玻璃
- **明/暗主题切换**：右下角 ◐ 按钮，持久化到 `localStorage`，首帧防闪
- **归档页标签筛选 + 年份分组**：服务端渲染全量列表，JS 渐进增强客户端筛选
- **giscus 评论**：按配置开关，未配置时不渲染任何脚本
- **无 JS 降级**：导航、文章列表、归档全量列表均在无 JS 时完整可用
- **i18n**：内置简体中文（`zh-CN`）与英文（`en`）
- **纯原生**：EJS + 单文件 CSS + 单文件 Vanilla JS，无框架依赖，npm 体积极小

---

## 快速开始

### 安装主题

**方式一：git clone（本地开发）**

```bash
git clone https://github.com/qpwlkq/hexo-theme-garage themes/garage
```

**方式二：npm 安装**

```bash
npm install hexo-theme-garage
```

Hexo 5+ 在 `themes/` 目录下找不到主题时会自动回退到 `node_modules/hexo-theme-garage`，安装后设置 `theme: garage` 即可，无需复制或软链。

### 启用主题

在站点 `_config.yml` 中设置：

```yaml
theme: garage
# 推荐 permalink（与主题的 /writing/ 美学一致；其他 permalink 也完全可用）
permalink: writing/:title/
```

用 `hexo init` 创建的站点已默认包含 `hexo-renderer-ejs`；否则需手动安装：

```bash
npm install hexo-renderer-ejs
```

### 必需的站点配置

> **重要**：主题的"标签筛选 + 年份归档"是一张**合一页**（所有文章全量渲染在同一个 HTML 中）。如果启用了归档/标签/分类分页，Hexo 会静默截断文章列表，导致筛选不完整。请在站点 `_config.yml` 中**显式关闭分页**：

```yaml
archive_generator:
  per_page: 0

tag_generator:
  per_page: 0

category_generator:
  per_page: 0
```

这是**站点级配置**，主题无法代为设置，必须手动加入。

---

## 配置参考

### 主题 `_config.yml` 键说明

在站点 `_config.yml` 中使用 `theme_config:` 块覆盖以下任意默认值：

| 键 | 默认值 | 说明 |
|---|---|---|
| `accent` | `"#2997ff"` | 全站主色调（CSS `--accent` 变量），十六进制颜色值 |
| `hero.portrait` | `/img/me.jpg` | 首屏头像路径（相对于站点 `source/`） |
| `hero.caption` | `"你的名字 · Your Name"` | 头像下方说明文字 |
| `hero.lines` | Apple "Think Different" 宣言 6 行 | 逐行动画文案，每行 `{ text: "...", dim: true/false }` |
| `hero.credit` | `'— Apple, "Think Different" (1997)'` | 宣言来源署名，留空则不显示 |
| `nav.works` | `"/#works"` | 菜单栏"作品"链接目标 |
| `nav.writing` | `"/archives/"` | 菜单栏"文字"链接目标 |
| `nav.about` | `"/about/"` | 菜单栏"关于"链接目标 |
| `works` | 示例条目一条 | 作品列表，每条含 `title`/`title_en`/`summary`/`status`/`demo_url`/`image`；**设为 `null` 或省略则整个作品幕不渲染** |
| `works[].status` | `running` | `running`（运行中）或 `archived`（已归档） |
| `contact` | 示例邮箱/GitHub | 联系幕配置；设为 `contact: ~` 则联系幕不渲染（深合并机制下省略该键不会覆盖默认值） |
| `contact.heading` | `"好的想法值得一封信。"` | 联系幕大标题 |
| `contact.email` | `you@example.com` | 邮箱地址，留空则不显示邮件按钮 |
| `contact.github` | `https://github.com/you` | GitHub 链接，留空则不显示 |
| `giscus.repo` | `（空）` | giscus 仓库，形如 `owner/repo`；**留空则不加载 giscus 脚本** |
| `giscus.repo_id` | `（空）` | giscus 仓库 ID |
| `giscus.category` | `（空）` | giscus Discussion 分类名 |
| `giscus.category_id` | `（空）` | giscus 分类 ID |
| `latest_posts` | `4` | 首页"最新文章"区域显示条数 |

### Front-matter 约定

**文章（Post）**

```yaml
---
title: 删到不能再删
subtitle: Subtract until it breaks   # 可选英文副题，显示在标题下方
date: 2026-06-01
tags: [实验笔记]
---
```

**关于页（`source/about/index.md`）**

```yaml
---
title: 关于我
layout: page
portrait: /img/me.jpg        # 有此字段时使用两栏版式（照片 + 文字）
heading: "指挥 AI\n敲代码的人。"   # \n 会渲染为 <br>，支持多行大标题
---
```

没有 `portrait` 字段时，关于页使用普通文章版式。

---

## 接入 giscus 评论

1. 前往 [giscus.app](https://giscus.app/zh-CN) 选择你的仓库并开启 Discussions
2. 在 giscus.app 配置页面获取四个参数：`data-repo`、`data-repo-id`、`data-category`、`data-category-id`
3. 在站点或主题配置中填入：

```yaml
# 站点 _config.yml 的 theme_config 块，或直接写入主题 _config.yml
giscus:
  repo: your-github-username/your-repo
  repo_id: R_xxxxxxxxxxxx
  category: Announcements
  category_id: DIC_xxxxxxxxxxxx
```

4. 重新构建即生效（每篇文章页底部自动出现评论区）

---

## 截图

**归档页（标签筛选 + 年份分组）**

![归档页截图](screenshots/archive.png)

**明亮主题**

![明亮主题截图](screenshots/light.png)

---

## FAQ

**Q：如何替换首屏宣言文案？**

在 `theme_config.hero.lines` 中替换每行的 `text`，`dim: true` 的行渲染为弱化色。`hero.credit` 控制署名行，留空则不显示。

**Q：如何隐藏作品台幕（Experiments）？**

在站点 `_config.yml` 的 `theme_config` 块中将 `works` 设为 null：

```yaml
theme_config:
  works: ~
```

整个作品台（kicker、statement、所有作品卡）均不渲染。

**Q：如何隐藏联系幕？**

在 `theme_config` 中显式置空：`contact: ~`。注意：仅省略/删除该键**无效**——Hexo 会深合并主题默认配置，默认的 contact 值仍会生效（与隐藏实验台的 `works: ~` 同理）。

**Q：有哪些推荐搭配插件？**

- [`hexo-generator-feed`](https://github.com/hexojs/hexo-generator-feed)：自动生成 RSS/Atom Feed
- [`hexo-generator-sitemap`](https://github.com/hexojs/hexo-generator-sitemap)：生成 sitemap.xml，利于搜索引擎索引

**Q：giscus 评论区的颜色跟随站点明暗开关吗？**

不跟随。giscus 使用 `preferred_color_scheme` 主题，配色由浏览器/操作系统的 `prefers-color-scheme` 媒体查询决定，而非站点右下角的明暗切换按钮。这是 giscus 的已知限制；如需严格同步，可在 `garage.js` 中监听主题变化后调用 giscus 的 postMessage API 手动切换。

**Q：页脚版权年份不更新？**

版权年基于构建时的 `new Date().getFullYear()`，在构建完成后冻结。如需每年自动更新，需每年重新构建部署（GitHub Actions 配置定时触发即可）。

---

## English

**hexo-theme-garage** is a keynote-style dark personal homepage theme for Hexo. It features a four-act landing page (hero with animated lines → experiments/works → lab notes/blog → contact), an adaptive top bar, light/dark toggle, tag-filtered archive, and optional giscus comments — all in plain EJS/CSS/JS with no framework dependency.

**Quick Start:**

```bash
git clone https://github.com/qpwlkq/hexo-theme-garage themes/garage
# in site _config.yml:
#   theme: garage
#   archive_generator: { per_page: 0 }
#   tag_generator:     { per_page: 0 }
#   category_generator:{ per_page: 0 }
```

---

## License

MIT © 2026 qpwlkq
