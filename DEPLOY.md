# 盛起机械科技 - 部署指南

本项目基于 [Astro](https://astro.build) 构建，`output: 'static'` 模式，构建产物为纯静态文件。

## 前置：构建

```bash
npm run build
```

构建产物位于 `dist/` 目录，包含所有 HTML、CSS、JS 和静态资源。

> **注意：** 联系表单的后端接口 `/api/inquiry` 是 Astro API 路由（POST）。在纯静态部署中该接口不可用。如需表单提交功能，请参考 [Vercel Serverless](#vercel推荐) 或 [Netlify Functions](#netlify) 配置。

---

## 选项一：Vercel（推荐）

Vercel 对 Astro 项目有一流支持，且免费额度充裕。

### 方式 A - Vercel CLI（快速部署）

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 在项目根目录执行（首次会引导登录）
vercel --prod
```

Vercel CLI 会自动识别 Astro 项目并使用正确的构建设置。

### 方式 B - Git 连接（自动部署）

1. 将项目推送到 GitHub / GitLab / Bitbucket
2. 在 [vercel.com](https://vercel.com) 导入仓库
3. Vercel 自动识别 Astro，无需手动配置
4. 每次 `git push` 自动触发部署

### 启用联系表单（Serverless Function）

联系表单的 `/api/inquiry` 需要服务端处理。安装 Vercel 适配器：

```bash
npm install @astrojs/vercel
```

修改 `astro.config.mjs`：

```js
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  site: 'https://www.shengqimachinery.com',
});
```

重新构建部署后表单即可正常工作。

---

## 选项二：Netlify

### 方式 A - Netlify Drop（拖拽上传，最简单）

1. 运行 `npm run build`
2. 将 `dist/` 整个文件夹拖拽到 [app.netlify.com/drop](https://app.netlify.com/drop)
3. 自动上线，可在设置中绑定自定义域名

### 方式 B - Netlify CLI

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### 方式 C - Git 连接

同 Vercel，导入 Git 仓库后 Netlify 自动识别 Astro 项目。

### 启用联系表单（Netlify Functions）

```bash
npm install @astrojs/netlify
```

修改 `astro.config.mjs`，将 adapter 换为 `@astrojs/netlify`，同上。

---

## 选项三：传统虚拟主机 / FTP 上传

适用于阿里云虚拟主机、西部数码、GoDaddy 等传统空间。

### 步骤

1. 运行 `npm run build`
2. 使用 FTP 客户端（如 FileZilla）连接服务器
3. 将 `dist/` 目录下的**全部内容**上传到服务器根目录（通常是 `public_html/`、`wwwroot/` 或 `htdocs/`）

```
dist/
├── index.html          → 上传到 /
├── about/
│   └── index.html      → 上传到 /about/
├── cases/
│   └── index.html      → 上传到 /cases/
├── contact/
│   └── index.html      → 上传到 /contact/
├── products/
│   └── index.html      → 上传到 /products/
├── favicon.svg
└── _astro/             → 上传到 /_astro/
    └── about.8v1XSKqN.css
```

### 注意事项

- **404 页面：** 传统主机通常不支持 SPA 回退。在主机控制面板中设置自定义 404 页面（如果有）。
- **联系表单：** 静态主机不支持 `/api/inquiry`。需另行搭建后端接收表单数据，或将表单改为第三方服务（如 Formspree、腾讯问卷）。
- **HTTPS：** 建议在主机控制面板中申请免费 SSL 证书（如 Let's Encrypt）。

---

## 部署后检查清单

- [ ] 首页正常加载，样式正确
- [ ] 所有页面（关于我们、产品中心、案例展示、联系我们）可访问
- [ ] 移动端响应式布局正常
- [ ] 图片和图标显示正确
- [ ] 自定义域名已绑定并启用 HTTPS
- [ ] 联系表单可正常提交（如启用）
