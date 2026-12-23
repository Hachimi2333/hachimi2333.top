# hachimi2333.top

Hachimi2333 的个人网站与博客，使用 [Astro 7](https://astro.build/) 构建纯静态站点，并适配 [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)。

## 特性

- 极简排版，支持浅色 / 深色主题切换（`localStorage` 持久化）
- 默认中文，支持一键切换中英文界面与标题
- 基于 Astro Content Collections 与 Sätteri Markdown 处理器管理文章
- 纯静态输出（SSG），适配 Cloudflare Workers Static Assets，无额外运行时适配器

## 技术栈

- **框架**：Astro 7
- **内容与 Markdown**：Content Collections（`glob` loader + `astro/zod`）、Sätteri
- **类型与格式**：TypeScript 6、`@astrojs/check`、Prettier（`prettier-plugin-astro`）
- **部署**：Cloudflare Workers（Static Assets + Wrangler）

## 快速开始

环境要求：Node.js 与 npm。

```bash
git clone https://github.com/Hachimi2333/hachimi2333.top.git
cd hachimi2333.top
npm install
npm run dev
```

打开终端提示的本地地址即可预览。

## 常用脚本

| 命令                   | 说明                                      |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | 启动本地开发服务器                        |
| `npm run build`        | 构建纯静态产物到 `dist/`                  |
| `npm run preview`      | 使用 Astro 预览构建产物                   |
| `npm run check`        | 运行 TypeScript 与 Astro 模板类型检查     |
| `npm run format`       | 使用 Prettier 格式化代码                  |
| `npm run format:check` | 检查代码格式                              |
| `npm run cf:dev`       | 构建并通过 Wrangler 本地仿真 Workers 运行 |

## 项目结构

```text
.
├── src/
│   ├── components/            # 复用组件（PostItem.astro）
│   ├── content/posts/         # Markdown 文章（文件名即 URL slug）
│   ├── layouts/               # 页面布局（BaseLayout.astro）
│   ├── lib/
│   │   ├── posts.ts           # 文章读取、排序、日期格式化与年份分组
│   │   ├── satteri-plugins.ts # Sätteri 插件（外链新窗口与图片懒加载）
│   │   └── site.ts            # 站点常量
│   ├── pages/                 # 路由页面（/、/blog/、/posts/[slug]/、/404.html）
│   ├── styles/global.css      # 全局样式与深浅色变量
│   └── content.config.ts      # Content Collections schema
├── .editorconfig              # 编辑器基础规范
├── .prettierrc.mjs            # Prettier 配置
├── astro.config.mjs           # Astro 配置
├── tsconfig.json              # TypeScript 配置
├── wrangler.jsonc             # Cloudflare Workers Static Assets 配置
├── AGENTS.md                  # 面向 AI Agent 的仓库开发指南
└── package.json
```

## 撰写文章

在 `src/content/posts/` 下新建 `.md` 文件（例如 `my-post.md` 对应路由 `/posts/my-post/`）：

```markdown
---
title: 文章标题
title_en: Optional English Title
published: 2026-12-23
description: '简短描述'
image: ''
category: 随笔
tags: ['标签1', '标签2']
draft: false
---

正文使用标准 CommonMark 与 GFM 语法。
```

`draft: true` 的文章不会在构建输出中发布。

## 部署

本项目使用 **Cloudflare Workers Static Assets** 部署（配置见 `wrangler.jsonc`，纯静态资源无需 `main` Worker 脚本）：

- **Workers Builds（推荐）**：在 Cloudflare 控制台关联 Git 仓库，构建命令设为 `npm run build`，部署命令设为 `npx wrangler deploy`。
- **手动部署**：登录 Wrangler 后执行 `npm run build && npx wrangler deploy`。

首次部署后，在对应 Worker 的 **Settings → Domains & Routes** 中绑定自定义域名 `hachimi2333.top`。

## License

[MIT](./LICENSE) © 2026 Hachimi2333
