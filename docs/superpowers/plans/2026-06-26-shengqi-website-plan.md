# 盛起机械科技官网 — 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建高密市盛起机械科技有限公司企业官网，5个静态页面 + 询价表单，工业硬朗风，Astro SSG。

**Architecture:** Astro 静态生成，组件按页面组装。数据（产品/案例）存为 TypeScript 文件，页面编译时读取。询价表单通过 Astro API 路由接收并存储为 JSON 文件。原生 CSS 实现全部样式，零 JS 框架依赖。

**Tech Stack:** Astro 5.x + TypeScript + 原生 CSS

## Global Constraints

- 所有页面 Lighthouse 性能评分 ≥ 90
- 移动端完全响应式（CSS Grid/Flexbox + 媒体查询）
- 图片全部使用 WebP 格式 + loading="lazy"
- 全站中文，无 i18n
- 一期无支付、无用户系统
- 表单提交存储为 JSON 文件
- 项目目录：`C:/Users/han/Desktop/shengqi-website/`

---

### Task 1: 项目初始化

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `public/favicon.svg`
- Create: `.gitignore`

**Interfaces:**
- Produces: 可运行的 Astro 项目骨架

- [ ] **Step 1: 初始化 npm 项目并安装 Astro**

```bash
cd "C:/Users/han/Desktop/shengqi-website"
npm init -y
npm install astro@latest
```

- [ ] **Step 2: 替换 package.json**

```json
{
  "name": "shengqi-website",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^5.0.0"
  }
}
```

- [ ] **Step 3: 创建 astro.config.mjs**

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://www.shengqimachinery.com',
});
```

- [ ] **Step 4: 创建 tsconfig.json**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": ["src/**/*"]
}
```

- [ ] **Step 5: 创建 src/env.d.ts**

```ts
/// <reference types="astro/client" />
```

- [ ] **Step 6: 创建 public/favicon.svg**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="4" fill="#1A1D22"/>
  <text x="16" y="22" text-anchor="middle" fill="#D4812B" font-size="18" font-weight="bold">盛</text>
</svg>
```

- [ ] **Step 7: 创建 .gitignore**

```
node_modules/
dist/
.DS_Store
```

- [ ] **Step 8: 验证**

```bash
npx astro dev --host 0.0.0.0
```
Expected: Astro 启动成功，访问 `http://localhost:4321` 看到空白页（尚无页面）

- [ ] **Step 9: 提交**

```bash
cd "C:/Users/han/Desktop/shengqi-website"
git init
git add -A
git commit -m "feat: scaffold astro project"
```

---

### Task 2: 全局样式 + CSS 变量

**Files:**
- Create: `src/styles/global.css`

**Interfaces:**
- Produces: `src/styles/global.css` — CSS 变量、reset、排版基类，被 BaseLayout 引入

- [ ] **Step 1: 创建全局样式文件**

```css
/* === CSS Variables === */
:root {
  --color-bg: #1A1D22;
  --color-surface: #2C3E50;
  --color-accent: #D4812B;
  --color-accent-hover: #E8953D;
  --color-text-muted: #A8AFB6;
  --color-card-bg: #F2EFE9;
  --color-white: #FFFFFF;
  --color-border: #3A3F47;

  --font-cn: 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
  --font-en: 'Rajdhani', 'Arial', sans-serif;

  --max-width: 1200px;
  --header-height: 64px;
  --radius: 4px;
  --transition: 0.25s ease;
}

/* === Reset === */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-cn);
  color: var(--color-white);
  background-color: var(--color-bg);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul, ol {
  list-style: none;
}

button {
  cursor: pointer;
  border: none;
  font-family: inherit;
}

/* === Typography === */
h1, h2, h3 {
  font-family: var(--font-en);
  font-weight: 700;
  line-height: 1.2;
}

h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
h3 { font-size: 1.25rem; }

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* === Utility === */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  font-size: 0.9375rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all var(--transition);
  border: 2px solid transparent;
}

.btn-primary {
  background: var(--color-accent);
  color: var(--color-white);
  border-color: var(--color-accent);
}
.btn-primary:hover {
  background: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
}

.btn-outline {
  background: transparent;
  color: var(--color-white);
  border-color: var(--color-white);
}
.btn-outline:hover {
  background: var(--color-white);
  color: var(--color-bg);
}

.section {
  padding: 5rem 0;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
}
```

- [ ] **Step 2: 验证**

创建临时 `src/pages/index.astro` 测试样式加载：

```astro
---
import '../styles/global.css';
---
<html>
  <body>
    <h1 style="color: var(--color-accent)">Test</h1>
  </body>
</html>
```

Expected: 看到橙金色标题，深色背景

- [ ] **Step 3: 清理并提交**

删除临时 index.astro。待 Task 3 重建。

```bash
git add -A && git commit -m "feat: add global styles and CSS variables"
```

---

### Task 3: BaseLayout 布局壳

**Files:**
- Create: `src/layouts/BaseLayout.astro`

**Interfaces:**
- Consumes: `src/styles/global.css`
- Produces: `<BaseLayout title="..." description="...">` 组件，接收插槽。所有页面包裹于此布局中。

- [ ] **Step 1: 创建 BaseLayout**

```astro
---
import '../styles/global.css';

interface Props {
  title: string;
  description?: string;
}

const { title, description = '盛起机械科技 — 专业车载储气桶制造商' } = Astro.props;
const fullTitle = `${title} | 盛起机械科技`;
---

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content={description} />
  <title>{fullTitle}</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <!-- fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&family=Rajdhani:wght@600;700&display=swap"
    rel="stylesheet"
  />
</head>
<body>
  <slot />
</body>
</html>
```

- [ ] **Step 2: 验证**

创建临时 `src/pages/index.astro`：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="首页">
  <h1 class="container" style="padding-top:2rem;color:white;">BaseLayout works</h1>
</BaseLayout>
```

Expected: 标题栏显示 "首页 | 盛起机械科技"，Google Fonts 加载正常，body 深色背景

- [ ] **Step 3: 提交**

```bash
git add -A && git commit -m "feat: add BaseLayout with fonts and meta"
```

---

### Task 4: Header + Footer

**Files:**
- Create: `src/components/Header.astro`
- Create: `src/components/Footer.astro`
- Modify: `src/layouts/BaseLayout.astro`（引入 Header + Footer）

**Interfaces:**
- Consumes: BaseLayout
- Produces: `<Header />` — 固定顶栏，LOGO + 导航 + [立即询价] 按钮；`<Footer />` — 页脚公司信息

- [ ] **Step 1: 创建 Header.astro**

```astro
---
const navItems = [
  { label: '首页', href: '/' },
  { label: '产品中心', href: '/products' },
  { label: '关于我们', href: '/about' },
  { label: '案例展示', href: '/cases' },
];
---

<header class="header">
  <div class="header__inner container">
    <a href="/" class="header__logo">
      <span class="header__logo-icon">◆</span>
      <span class="header__logo-text">盛起机械</span>
    </a>
    <nav class="header__nav">
      {navItems.map(item => (
        <a href={item.href} class="header__link">{item.label}</a>
      ))}
    </nav>
    <a href="/contact" class="btn btn-primary header__cta">立即询价</a>
    <button class="header__burger" aria-label="菜单" id="burger">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<style>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--header-height);
  background: rgba(26, 29, 34, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 2px solid var(--color-border);
}
.header__inner {
  display: flex;
  align-items: center;
  height: 100%;
  gap: 2rem;
}
.header__logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--color-white);
  white-space: nowrap;
}
.header__logo-icon {
  color: var(--color-accent);
  font-size: 1.5rem;
}
.header__nav {
  display: flex;
  gap: 1.5rem;
  flex: 1;
  justify-content: center;
}
.header__link {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  transition: color var(--transition);
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
}
.header__link:hover,
.header__link.active {
  color: var(--color-white);
  border-bottom-color: var(--color-accent);
}
.header__cta {
  white-space: nowrap;
}
.header__burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  padding: 4px;
}
.header__burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-white);
  transition: var(--transition);
}

@media (max-width: 768px) {
  .header__nav,
  .header__cta {
    display: none;
  }
  .header__burger {
    display: flex;
  }
}
</style>
```

- [ ] **Step 2: 创建 Footer.astro**

```astro
---
import { siteInfo } from '../data/site';
---

<footer class="footer">
  <div class="footer__inner container">
    <div class="footer__brand">
      <span class="footer__logo">◆ 盛起机械</span>
      <p class="footer__desc">专业车载储气桶制造商，为汽修与改装行业提供安全可靠的储气解决方案。</p>
    </div>
    <div class="footer__info">
      <p>{siteInfo.company}</p>
      <p>{siteInfo.address}</p>
      <p>电话：{siteInfo.phone}</p>
      <p>邮箱：{siteInfo.email}</p>
    </div>
    <div class="footer__bottom">
      <p>© {new Date().getFullYear()} {siteInfo.company} 版权所有</p>
      <p>鲁ICP备XXXXXXXX号</p>
    </div>
  </div>
</footer>

<style>
.footer {
  background: #14171B;
  border-top: 3px solid var(--color-accent);
  padding: 3rem 0 1.5rem;
  margin-top: 4rem;
}
.footer__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
.footer__logo {
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--color-accent);
}
.footer__desc {
  margin-top: 0.75rem;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  max-width: 320px;
}
.footer__info {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  line-height: 1.8;
}
.footer__bottom {
  grid-column: 1 / -1;
  border-top: 1px solid var(--color-border);
  padding-top: 1.5rem;
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

@media (max-width: 640px) {
  .footer__inner {
    grid-template-columns: 1fr;
  }
  .footer__bottom {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}
</style>
```

- [ ] **Step 3: 更新 BaseLayout.astro 引入 Header + Footer**

在 `<body>` 内、`<slot />` 前后添加：

```astro
<body>
  <Header />
  <main style="padding-top: var(--header-height);">
    <slot />
  </main>
  <Footer />
</body>
```

并在 frontmatter 顶部添加 import：

```astro
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
```

- [ ] **Step 4: 验证**

`npx astro dev` → 访问 `http://localhost:4321`，应看到固定顶栏（LOGO + 导航 + 按钮）和页脚

- [ ] **Step 5: 提交**

```bash
git add -A && git commit -m "feat: add Header, Footer, and wire into BaseLayout"
```

---

### Task 5: 数据文件 + 类型定义

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/site.ts`
- Create: `src/data/products.ts`
- Create: `src/data/cases.ts`
- Create: `src/data/advantages.ts`

**Interfaces:**
- Produces: 类型定义 `Product`, `Case`, `Advantage`；数据导出数组 `products`, `cases`, `advantages`；站点信息 `siteInfo`

- [ ] **Step 1: 创建类型定义 src/types/index.ts**

```ts
export interface Product {
  id: string;
  model: string;
  category: string;
  capacity: string;
  pressure: string;
  material: string;
  certification: string;
  image: string;
  description: string;
}

export interface Case {
  id: string;
  title: string;
  client: string;
  product: string;
  description: string;
  images: string[];
}

export interface Advantage {
  icon: string;
  title: string;
  description: string;
}
```

- [ ] **Step 2: 创建 src/data/site.ts**

```ts
export const siteInfo = {
  company: '高密市盛起机械科技有限公司',
  shortName: '盛起机械',
  address: '山东省潍坊市高密市[具体地址]',
  phone: '0536-XXXXXXX',
  email: 'info@shengqimachinery.com',
};
```

- [ ] **Step 3: 创建 src/data/products.ts**

```ts
import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'cng-80l',
    model: 'CNG-80L',
    category: 'CNG',
    capacity: '80L',
    pressure: '20MPa',
    material: '30CrMo 合金钢',
    certification: 'GB/T 17258',
    image: '/images/products/cng-80l.webp',
    description: '适用于出租车、教练车改装，80L大容量，续航里程长。',
  },
  {
    id: 'cng-65l',
    model: 'CNG-65L',
    category: 'CNG',
    capacity: '65L',
    pressure: '20MPa',
    material: '30CrMo 合金钢',
    certification: 'GB/T 17258',
    image: '/images/products/cng-65l.webp',
    description: '紧凑型设计，适用于小型轿车改装，安装灵活。',
  },
  {
    id: 'lpg-60l',
    model: 'LPG-60L',
    category: 'LPG',
    capacity: '60L',
    pressure: '2.1MPa',
    material: 'SG295 钢板',
    certification: 'GB/T 17259',
    image: '/images/products/lpg-60l.webp',
    description: '液化石油气储气桶，经济实惠，广泛适配各类车型。',
  },
  {
    id: 'lpg-80l',
    model: 'LPG-80L',
    category: 'LPG',
    capacity: '80L',
    pressure: '2.1MPa',
    material: 'SG295 钢板',
    certification: 'GB/T 17259',
    image: '/images/products/lpg-80l.webp',
    description: '大容量LPG储气桶，适合中大型车辆改装需求。',
  },
  {
    id: 'air-100l',
    model: 'AIR-100L',
    category: '压缩空气',
    capacity: '100L',
    pressure: '1.0MPa',
    material: 'Q345R 碳钢',
    certification: 'TSG 21-2016',
    image: '/images/products/air-100l.webp',
    description: '工业级压缩空气储气罐，用于汽修厂气动工具供气系统。',
  },
  {
    id: 'air-200l',
    model: 'AIR-200L',
    category: '压缩空气',
    capacity: '200L',
    pressure: '1.0MPa',
    material: 'Q345R 碳钢',
    certification: 'TSG 21-2016',
    image: '/images/products/air-200l.webp',
    description: '大容量储气罐，适合多工位汽修厂集中供气方案。',
  },
];
```

- [ ] **Step 4: 创建 src/data/cases.ts**

```ts
import type { Case } from '../types';

export const cases: Case[] = [
  {
    id: 'case-1',
    title: '大众捷达出租车队 CNG 改装',
    client: 'XX市出租车公司',
    product: 'CNG-80L',
    description: '为50辆捷达出租车统一安装CNG-80L储气桶，完成全部压力测试和安检认证。',
    images: ['/images/cases/case-1.webp'],
  },
  {
    id: 'case-2',
    title: '汽修厂集中供气系统',
    client: '高密市顺达汽修厂',
    product: 'AIR-200L',
    description: '为6工位汽修厂部署集中供气系统，安装2台AIR-200L储气罐，稳定供气压力。',
    images: ['/images/cases/case-2.webp'],
  },
  {
    id: 'case-3',
    title: '驾校教练车 LPG 改装',
    client: 'XX市驾校',
    product: 'LPG-60L',
    description: '为30辆驾校教练车改装LPG双燃料系统，降低运营成本约40%。',
    images: ['/images/cases/case-3.webp'],
  },
];
```

- [ ] **Step 5: 创建 src/data/advantages.ts**

```ts
import type { Advantage } from '../types';

export const advantages: Advantage[] = [
  {
    icon: 'cert',
    title: '国家认证',
    description: '产品通过 GB/T 17258、GB/T 17259 等国家标准认证，安全可靠。',
  },
  {
    icon: 'custom',
    title: '按需定制',
    description: '根据车型和使用场景定制容量、压力等级和安装方案。',
  },
  {
    icon: 'service',
    title: '售后保障',
    description: '提供安装指导、定期检测提醒和2年质保服务。',
  },
];
```

- [ ] **Step 6: 验证**

```bash
npx astro dev
```
Expected: 无编译错误，数据文件正确被 TypeScript 解析

- [ ] **Step 7: 提交**

```bash
git add -A && git commit -m "feat: add types, site info, and product/case/advantage data"
```

---

### Task 6: SectionTitle + HeroBanner

**Files:**
- Create: `src/components/SectionTitle.astro`
- Create: `src/components/HeroBanner.astro`

**Interfaces:**
- Consumes: CSS 变量
- Produces: `<SectionTitle title="..." subtitle="..." />`、`<HeroBanner />`

- [ ] **Step 1: 创建 SectionTitle.astro**

```astro
---
interface Props {
  title: string;
  subtitle?: string;
}

const { title, subtitle } = Astro.props;
---

<div class="section-title">
  <h2>{title}</h2>
  {subtitle && <p>{subtitle}</p>}
</div>

<style>
.section-title {
  margin-bottom: 3rem;
  text-align: center;
}
.section-title h2 {
  color: var(--color-white);
  position: relative;
  display: inline-block;
}
.section-title h2::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: var(--color-accent);
  margin: 0.75rem auto 0;
}
.section-title p {
  color: var(--color-text-muted);
  margin-top: 0.75rem;
  font-size: 1.0625rem;
}
</style>
```

- [ ] **Step 2: 创建 HeroBanner.astro**

```astro
---

---

<section class="hero">
  <div class="hero__overlay"></div>
  <div class="hero__content container">
    <h1 class="hero__title">盛起机械 <span class="hero__accent">·</span> 安全储气专家</h1>
    <p class="hero__subtitle">专业车载储气桶制造商 — 为汽修与改装行业提供安全可靠的储气解决方案</p>
    <div class="hero__actions">
      <a href="/products" class="btn btn-primary">查看产品</a>
      <a href="/contact" class="btn btn-outline">立即询价</a>
    </div>
  </div>
  <div class="hero__scroll-indicator">
    <span></span>
  </div>
</section>

<style>
.hero {
  position: relative;
  height: calc(100vh - var(--header-height));
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background:
    linear-gradient(135deg, rgba(26,29,34,0.92), rgba(44,62,80,0.85)),
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 3px);
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(ellipse at 30% 50%, rgba(212,129,43,0.12) 0%, transparent 60%);
}
.hero__overlay {
  position: absolute;
  inset: 0;
  border-left: 4px solid var(--color-accent);
}
.hero__content {
  position: relative;
  z-index: 1;
  max-width: 800px;
}
.hero__title {
  color: var(--color-white);
  margin-bottom: 1rem;
  letter-spacing: 0.02em;
}
.hero__accent {
  color: var(--color-accent);
}
.hero__subtitle {
  color: var(--color-text-muted);
  font-size: 1.125rem;
  margin-bottom: 2.5rem;
  line-height: 1.7;
}
.hero__actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
.hero__scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
}
.hero__scroll-indicator span {
  display: block;
  width: 24px;
  height: 40px;
  border: 2px solid var(--color-text-muted);
  border-radius: 12px;
  position: relative;
}
.hero__scroll-indicator span::after {
  content: '';
  display: block;
  width: 4px;
  height: 8px;
  background: var(--color-accent);
  border-radius: 2px;
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollPulse 1.5s ease-in-out infinite;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 1; top: 8px; }
  50% { opacity: 0.3; top: 16px; }
}

@media (max-width: 640px) {
  .hero {
    min-height: 400px;
  }
  .hero__subtitle {
    font-size: 1rem;
  }
}
</style>
```

- [ ] **Step 3: 验证**

更新 `src/pages/index.astro` 测试（内容将在 Task 8 补全）：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import HeroBanner from '../components/HeroBanner.astro';
---
<BaseLayout title="首页">
  <HeroBanner />
</BaseLayout>
```

Expected: Hero 大图区域显示，标题/副标题/按钮正常，滚动指示器有动画

- [ ] **Step 4: 提交**

```bash
git add -A && git commit -m "feat: add SectionTitle and HeroBanner components"
```

---

### Task 7: AdvantageCard + ProductCard + CaseCard

**Files:**
- Create: `src/components/AdvantageCard.astro`
- Create: `src/components/ProductCard.astro`
- Create: `src/components/CaseCard.astro`

**Interfaces:**
- Consumes: 类型 `Advantage`, `Product`, `Case`
- Produces: 三个可复用卡片组件

- [ ] **Step 1: 创建 AdvantageCard.astro**

```astro
---
import type { Advantage } from '../types';

const { icon, title, description } = Astro.props as Advantage;
---

<div class="adv-card">
  <div class="adv-card__icon">
    <span class="adv-card__icon-inner">{icon}</span>
  </div>
  <h3 class="adv-card__title">{title}</h3>
  <p class="adv-card__desc">{description}</p>
</div>

<style>
.adv-card {
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  padding: 2rem 1.5rem;
  text-align: center;
  transition: border-color var(--transition), transform var(--transition);
}
.adv-card:hover {
  border-color: var(--color-accent);
  transform: translateY(-4px);
}
.adv-card__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--color-accent);
  border-radius: 50%;
}
.adv-card__icon-inner {
  font-size: 1.5rem;
  color: var(--color-accent);
}
.adv-card__title {
  color: var(--color-white);
  margin-bottom: 0.5rem;
  font-size: 1.125rem;
}
.adv-card__desc {
  color: var(--color-text-muted);
  font-size: 0.9375rem;
  line-height: 1.6;
}
</style>
```

- [ ] **Step 2: 创建 ProductCard.astro**

```astro
---
import type { Product } from '../types';

const p = Astro.props as Product;
---

<article class="prod-card">
  <div class="prod-card__img">
    <img
      src={p.image}
      alt={p.model}
      loading="lazy"
      width="400"
      height="300"
    />
    <span class="prod-card__category">{p.category}</span>
  </div>
  <div class="prod-card__body">
    <h3 class="prod-card__model">{p.model}</h3>
    <ul class="prod-card__specs">
      <li><span>容量</span>{p.capacity}</li>
      <li><span>压力</span>{p.pressure}</li>
      <li><span>材质</span>{p.material}</li>
      <li><span>认证</span>{p.certification}</li>
    </ul>
    <p class="prod-card__desc">{p.description}</p>
    <a href="/contact" class="btn btn-primary prod-card__btn">询价</a>
  </div>
</article>

<style>
.prod-card {
  background: var(--color-card-bg);
  color: var(--color-bg);
  border: 2px solid var(--color-border);
  overflow: hidden;
  transition: border-color var(--transition), transform var(--transition);
}
.prod-card:hover {
  border-color: var(--color-accent);
  transform: translateY(-4px);
}
.prod-card__img {
  position: relative;
  background: #ddd;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.prod-card__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.prod-card__category {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--color-accent);
  color: var(--color-white);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.prod-card__body {
  padding: 1.25rem;
}
.prod-card__model {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  color: var(--color-bg);
}
.prod-card__specs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}
.prod-card__specs li {
  font-size: 0.8125rem;
  color: var(--color-surface);
}
.prod-card__specs li span {
  color: var(--color-text-muted);
  margin-right: 0.35rem;
}
.prod-card__specs li span::after {
  content: ':';
}
.prod-card__desc {
  font-size: 0.875rem;
  color: #555;
  margin-bottom: 1rem;
  line-height: 1.5;
}
.prod-card__btn {
  width: 100%;
  font-size: 0.8125rem;
  padding: 0.6rem 1rem;
}
</style>
```

- [ ] **Step 3: 创建 CaseCard.astro**

```astro
---
import type { Case } from '../types';

const c = Astro.props as Case;
---

<article class="case-card">
  <div class="case-card__img">
    <img
      src={c.images[0]}
      alt={c.title}
      loading="lazy"
      width="600"
      height="400"
    />
  </div>
  <div class="case-card__body">
    <span class="case-card__client">{c.client}</span>
    <h3 class="case-card__title">{c.title}</h3>
    <p class="case-card__desc">{c.description}</p>
    <span class="case-card__product">使用产品：{c.product}</span>
  </div>
</article>

<style>
.case-card {
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  overflow: hidden;
  transition: border-color var(--transition);
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.case-card:hover {
  border-color: var(--color-accent);
}
.case-card__img {
  background: #333;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}
.case-card__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.case-card__body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.case-card__client {
  font-size: 0.75rem;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
}
.case-card__title {
  color: var(--color-white);
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}
.case-card__desc {
  color: var(--color-text-muted);
  font-size: 0.9375rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.case-card__product {
  font-size: 0.8125rem;
  color: var(--color-accent);
  font-weight: 700;
}

@media (max-width: 640px) {
  .case-card {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 4: 验证**

```bash
npx astro dev
```
Expected: 编译无错误（卡片组件暂无页面使用，但应可正常导入）

- [ ] **Step 5: 提交**

```bash
git add -A && git commit -m "feat: add AdvantageCard, ProductCard, and CaseCard components"
```

---

### Task 8: 首页 (index.astro)

**Files:**
- Create/Overwrite: `src/pages/index.astro`

**Interfaces:**
- Consumes: BaseLayout, HeroBanner, SectionTitle, AdvantageCard, ProductCard, CaseCard，数据文件
- Produces: 完整首页

- [ ] **Step 1: 创建首页**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import HeroBanner from '../components/HeroBanner.astro';
import SectionTitle from '../components/SectionTitle.astro';
import AdvantageCard from '../components/AdvantageCard.astro';
import ProductCard from '../components/ProductCard.astro';
import CaseCard from '../components/CaseCard.astro';
import { advantages } from '../data/advantages';
import { products } from '../data/products';
import { cases } from '../data/cases';

const hotProducts = products.slice(0, 3);
const featuredCases = cases.slice(0, 2);
---

<BaseLayout title="首页" description="高密市盛起机械科技 — 专业车载储气桶制造商">
  <HeroBanner />

  <!-- 核心优势 -->
  <section class="section">
    <div class="container">
      <SectionTitle title="为什么选择盛起" subtitle="三大核心优势，保障您的每一次选择" />
      <div class="grid-3">
        {advantages.map((adv) => <AdvantageCard {...adv} />)}
      </div>
    </div>
  </section>

  <!-- 热销产品 -->
  <section class="section" style="background: var(--color-surface);">
    <div class="container">
      <SectionTitle title="热销产品" subtitle="广泛应用于汽修厂、出租车公司和改装店" />
      <div class="grid-3">
        {hotProducts.map((p) => <ProductCard {...p} />)}
      </div>
      <div style="text-align:center; margin-top:2.5rem;">
        <a href="/products" class="btn btn-outline">查看全部产品</a>
      </div>
    </div>
  </section>

  <!-- 合作案例 -->
  <section class="section">
    <div class="container">
      <SectionTitle title="合作案例" subtitle="真实安装案例，见证专业品质" />
      <div class="grid-2" style="gap:2rem;">
        {featuredCases.map((c) => <CaseCard {...c} />)}
      </div>
      <div style="text-align:center; margin-top:2rem;">
        <a href="/cases" class="btn btn-outline">更多案例</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
  .grid-2 {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 2: 验证**

```bash
npx astro dev
```
Expected: 首页完整展示 — Hero → 优势 → 产品 → 案例 → 页脚

- [ ] **Step 3: 提交**

```bash
git add -A && git commit -m "feat: build homepage with hero, advantages, products, cases"
```

---

### Task 9: 产品中心页 (products.astro)

**Files:**
- Create: `src/pages/products.astro`

**Interfaces:**
- Consumes: BaseLayout, SectionTitle, ProductCard，products 数据
- Produces: 完整产品中心页

- [ ] **Step 1: 创建产品中心页**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import SectionTitle from '../components/SectionTitle.astro';
import ProductCard from '../components/ProductCard.astro';
import { products } from '../data/products';

const categories = [...new Set(products.map(p => p.category))];
---

<BaseLayout title="产品中心" description="盛起机械车载储气桶全系列产品">
  <section class="section">
    <div class="container">
      <SectionTitle title="产品中心" subtitle="全系列车载储气桶，满足不同改装需求" />

      <!-- 分类过滤 -->
      <div class="filter-bar">
        <button class="filter-btn active" data-cat="all">全部</button>
        {categories.map(cat => (
          <button class="filter-btn" data-cat={cat}>{cat}</button>
        ))}
      </div>

      <!-- 产品网格 -->
      <div id="product-grid" class="grid-3">
        {products.map(p => (
          <div class="product-item" data-category={p.category}>
            <ProductCard {...p} />
          </div>
        ))}
      </div>

      <!-- CTA -->
      <div style="text-align:center; margin-top:3rem;">
        <p style="color:var(--color-text-muted);margin-bottom:1rem;">没有找到合适的产品？我们支持按需定制</p>
        <a href="/contact" class="btn btn-primary">联系定制</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.filter-bar {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}
.filter-btn {
  background: transparent;
  color: var(--color-text-muted);
  border: 2px solid var(--color-border);
  padding: 0.5rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all var(--transition);
}
.filter-btn:hover,
.filter-btn.active {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

@media (max-width: 768px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>

<script>
  // 分类切换（仅此一处少量 JS）
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll<HTMLElement>('.product-item').forEach(item => {
        item.style.display = cat === 'all' || item.dataset.category === cat ? '' : 'none';
      });
    });
  });
</script>
```

- [ ] **Step 2: 验证**

```bash
npx astro dev
```
Expected: 产品中心页展示所有产品，分类按钮可切换显示

- [ ] **Step 3: 提交**

```bash
git add -A && git commit -m "feat: add products page with category filter"
```

---

### Task 10: 关于我们 + 案例展示页

**Files:**
- Create: `src/pages/about.astro`
- Create: `src/pages/cases.astro`

**Interfaces:**
- Consumes: BaseLayout, SectionTitle, CaseCard，siteInfo/cases 数据
- Produces: 关于我们页、案例展示页

- [ ] **Step 1: 创建关于我们页**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import SectionTitle from '../components/SectionTitle.astro';
import { siteInfo } from '../data/site';
---

<BaseLayout title="关于我们" description={`${siteInfo.company} — 公司介绍`}>
  <section class="section">
    <div class="container" style="max-width:800px;">
      <SectionTitle title="关于我们" subtitle="安全储气，匠心制造" />

      <div class="about-body">
        <p class="about-lead">
          {siteInfo.company}是一家专注于车载储气桶研发与制造的高新技术企业，
          坐落于山东省高密市。公司致力于为汽车维修与改装行业提供安全、可靠、
          高效的储气解决方案。
        </p>

        <div class="about-grid">
          <div class="about-item">
            <span class="about-item__num">15+</span>
            <span class="about-item__label">年行业经验</span>
          </div>
          <div class="about-item">
            <span class="about-item__num">5000+</span>
            <span class="about-item__label">年产量（套）</span>
          </div>
          <div class="about-item">
            <span class="about-item__num">300+</span>
            <span class="about-item__label">合作客户</span>
          </div>
          <div class="about-item">
            <span class="about-item__num">GB/T</span>
            <span class="about-item__label">国家标准认证</span>
          </div>
        </div>

        <h3>资质认证</h3>
        <ul class="about-list">
          <li>GB/T 17258 车用压缩天然气钢瓶</li>
          <li>GB/T 17259 车用液化石油气钢瓶</li>
          <li>TSG 21-2016 固定式压力容器安全技术监察规程</li>
          <li>ISO 9001 质量管理体系认证</li>
        </ul>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
.about-body {
  color: var(--color-text-muted);
  line-height: 1.8;
}
.about-lead {
  font-size: 1.125rem;
  color: var(--color-white);
  margin-bottom: 3rem;
  border-left: 4px solid var(--color-accent);
  padding-left: 1.5rem;
}
.about-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 3rem;
}
.about-item {
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  padding: 1.5rem 1rem;
  text-align: center;
}
.about-item__num {
  display: block;
  font-family: var(--font-en);
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-accent);
}
.about-item__label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
}
.about-body h3 {
  color: var(--color-white);
  margin-bottom: 1rem;
  font-size: 1.25rem;
}
.about-list {
  list-style: disc;
  padding-left: 1.5rem;
  margin-bottom: 2rem;
}
.about-list li {
  margin-bottom: 0.5rem;
}

@media (max-width: 640px) {
  .about-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
```

- [ ] **Step 2: 创建案例展示页**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import SectionTitle from '../components/SectionTitle.astro';
import CaseCard from '../components/CaseCard.astro';
import { cases } from '../data/cases';
---

<BaseLayout title="案例展示" description="盛起机械储气桶安装案例">
  <section class="section">
    <div class="container">
      <SectionTitle title="案例展示" subtitle="真实客户，真实场景，真实效果" />
      <div class="case-list">
        {cases.map(c => <CaseCard {...c} />)}
      </div>
      <div style="text-align:center; margin-top:3rem;">
        <p style="color:var(--color-text-muted);margin-bottom:1rem;">您的项目也将成为下一个案例</p>
        <a href="/contact" class="btn btn-primary">提交需求</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
.case-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
</style>
```

- [ ] **Step 3: 验证**

```bash
npx astro dev
```
Expected: 关于我们页 + 案例展示页正常显示

- [ ] **Step 4: 提交**

```bash
git add -A && git commit -m "feat: add about and cases pages"
```

---

### Task 11: InquiryForm + 联系页 + API 路由

**Files:**
- Create: `src/components/InquiryForm.astro`
- Create: `src/pages/contact.astro`
- Create: `src/pages/api/inquiry.ts`

**Interfaces:**
- Consumes: products 数据，siteInfo
- Produces: 询价表单组件 + 联系页面 + POST API 路由

- [ ] **Step 1: 创建 InquiryForm.astro**

```astro
---
import { products } from '../data/products';
---

<form class="form" id="inquiry-form" method="POST" action="/api/inquiry">
  <div class="form__row">
    <div class="form__field">
      <label for="name">姓名 <span class="required">*</span></label>
      <input type="text" id="name" name="name" required placeholder="您的姓名" minlength="2" maxlength="20" />
    </div>
    <div class="form__field">
      <label for="phone">电话 <span class="required">*</span></label>
      <input type="tel" id="phone" name="phone" required placeholder="手机号码" pattern="1[3-9]\d{9}" />
    </div>
  </div>
  <div class="form__field">
    <label for="company">公司名称</label>
    <input type="text" id="company" name="company" placeholder="您的公司名称（选填）" />
  </div>
  <div class="form__field">
    <label for="product">感兴趣的产品 <span class="required">*</span></label>
    <select id="product" name="product" required>
      <option value="">请选择产品</option>
      {products.map(p => (
        <option value={p.model}>{p.model} — {p.category}</option>
      ))}
    </select>
  </div>
  <div class="form__field">
    <label for="message">备注</label>
    <textarea id="message" name="message" rows="4" placeholder="请描述您的需求（选填，最多500字）" maxlength="500"></textarea>
  </div>
  <button type="submit" class="btn btn-primary form__submit">提交询价</button>
  <p id="form-msg" class="form__msg"></p>
</form>

<style>
.form {
  max-width: 560px;
  margin: 0 auto;
}
.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.form__field {
  margin-bottom: 1.25rem;
}
.form__field label {
  display: block;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-white);
  margin-bottom: 0.4rem;
}
.required {
  color: var(--color-accent);
}
.form__field input,
.form__field select,
.form__field textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  background: #252930;
  border: 2px solid var(--color-border);
  color: var(--color-white);
  font-size: 0.9375rem;
  font-family: var(--font-cn);
  transition: border-color var(--transition);
}
.form__field input:focus,
.form__field select:focus,
.form__field textarea:focus {
  outline: none;
  border-color: var(--color-accent);
}
.form__field textarea {
  resize: vertical;
  min-height: 100px;
}
.form__submit {
  width: 100%;
  padding: 0.9rem;
  font-size: 1rem;
}
.form__msg {
  text-align: center;
  margin-top: 1rem;
  font-size: 0.9375rem;
}
.form__msg.success {
  color: #27AE60;
}
.form__msg.error {
  color: #E74C3C;
}

@media (max-width: 480px) {
  .form__row {
    grid-template-columns: 1fr;
  }
}
</style>

<script>
  const form = document.getElementById('inquiry-form') as HTMLFormElement;
  const msg = document.getElementById('form-msg')!;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form__msg';

    const data = new FormData(form);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        body: data,
      });
      if (res.ok) {
        msg.textContent = '✓ 询价已提交，我们将在1个工作日内联系您！';
        msg.className = 'form__msg success';
        form.reset();
      } else {
        const err = await res.json();
        msg.textContent = err.error || '提交失败，请稍后再试';
        msg.className = 'form__msg error';
      }
    } catch {
      msg.textContent = '网络错误，请检查连接后重试';
      msg.className = 'form__msg error';
    }
  });
</script>
```

- [ ] **Step 2: 创建联系页面 contact.astro**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import SectionTitle from '../components/SectionTitle.astro';
import InquiryForm from '../components/InquiryForm.astro';
import { siteInfo } from '../data/site';
---

<BaseLayout title="联系询价" description="联系盛起机械，获取储气桶报价">
  <section class="section">
    <div class="container">
      <SectionTitle title="联系询价" subtitle="填写表单，获取专属报价方案" />

      <div class="contact-layout">
        <div class="contact-form-wrap">
          <InquiryForm />
        </div>
        <aside class="contact-info">
          <h3>联系方式</h3>
          <div class="contact-item">
            <span class="contact-icon">📍</span>
            <span>{siteInfo.address}</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">📞</span>
            <span>{siteInfo.phone}</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">✉️</span>
            <span>{siteInfo.email}</span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
.contact-layout {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 3rem;
  align-items: start;
}
.contact-info h3 {
  color: var(--color-white);
  margin-bottom: 1.5rem;
  font-size: 1.25rem;
  border-bottom: 2px solid var(--color-accent);
  padding-bottom: 0.75rem;
  display: inline-block;
}
.contact-item {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 1rem;
  color: var(--color-text-muted);
  font-size: 0.9375rem;
}

@media (max-width: 768px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 3: 创建 API 路由 src/pages/api/inquiry.ts**

```ts
import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const name = data.get('name')?.toString().trim();
  const phone = data.get('phone')?.toString().trim();
  const company = data.get('company')?.toString().trim() || '';
  const product = data.get('product')?.toString().trim();
  const message = data.get('message')?.toString().trim() || '';

  // 验证必填
  if (!name || !phone || !product) {
    return new Response(JSON.stringify({ error: '请填写所有必填字段' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 验证手机号
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return new Response(JSON.stringify({ error: '请输入有效的手机号码' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const inquiry = {
    id: Date.now().toString(36),
    name,
    phone,
    company,
    product,
    message,
    createdAt: new Date().toISOString(),
  };

  // 保存到 JSON 文件
  const dataDir = path.join(process.cwd(), 'data', 'inquiries');
  fs.mkdirSync(dataDir, { recursive: true });
  const filePath = path.join(dataDir, `${inquiry.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(inquiry, null, 2), 'utf-8');

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
```

- [ ] **Step 4: 验证**

```bash
npx astro dev
```

访问联系页 → 填写并提交表单 → 检查 `data/inquiries/` 目录是否有新 JSON 文件

Expected: 提交成功，显示成功消息，JSON 文件生成

- [ ] **Step 5: 提交**

```bash
git add -A && git commit -m "feat: add inquiry form, contact page, and API route"
```

---

### Task 12: 响应式打磨 + 最终构建

**Files:**
- Modify: `src/styles/global.css`（补全移动端通用样式）
- Check: 所有 `.astro` 文件的 `@media` 查询

**Interfaces:**
- 无新增接口，全站优化

- [ ] **Step 1: 在 global.css 末尾补全移动端全局优化**

```css
/* === Responsive helpers === */
@media (max-width: 768px) {
  :root {
    --header-height: 56px;
  }
  .section {
    padding: 3rem 0;
  }
  .btn {
    padding: 0.65rem 1.5rem;
    font-size: 0.875rem;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }
}
```

- [ ] **Step 2: 添加构建时创建占位图脚本**

创建 `scripts/generate-placeholders.js`：

```js
// 提示用户替换占位图 — 构建时打印提示
console.log('📸 请将产品图片放到 public/images/products/ 目录');
console.log('📸 请将案例图片放到 public/images/cases/ 目录');
console.log('📸 当前使用占位灰色图');
```

在 `package.json` 添加：

```json
"scripts": {
  "dev": "astro dev",
  "build": "node scripts/generate-placeholders.js && astro build",
  "preview": "astro preview"
}
```

- [ ] **Step 3: 完整构建验证**

```bash
npx astro build
```

Expected: 构建成功，无错误。`dist/` 目录包含所有静态 HTML + CSS

- [ ] **Step 4: 性能自查**

```
npx astro preview
```

在浏览器中打开 → F12 → Lighthouse 测试每个页面

- [ ] **Step 5: 提交**

```bash
git add -A && git commit -m "polish: responsive tweaks and build verification"
```

---

### Task 13: 部署配置

**Files:**
- 无代码修改（产出部署说明）

- [ ] **Step 1: 生成静态文件**

```bash
npx astro build
```

`dist/` 目录即为可部署的纯静态文件。

- [ ] **Step 2: 部署选项**

三种方式按需选择：

| 方式 | 命令/操作 |
|------|-----------|
| **Vercel** | `npx vercel --prod`（安装 Vercel CLI 后自动识别 Astro） |
| **传统虚拟主机** | 上传 `dist/` 全部内容到服务器根目录 |
| **Netlify** | 拖拽 `dist/` 到 Netlify Drop |

- [ ] **Step 3: 提交最终版本**

```bash
git add -A && git commit -m "docs: add deployment instructions"
```

---

## 任务执行顺序

```
Task 1 (脚手架) → Task 2 (样式) → Task 3 (布局)
                                         ↓
                                    Task 4 (Header/Footer)
                                         ↓
                                    Task 5 (数据)
                                         ↓
                          ┌──────────────┴──────────────┐
                          ↓                              ↓
                    Task 6 (Banner)               Task 7 (卡片组件)
                          ↓                              ↓
                          └──────────────┬──────────────┘
                                         ↓
                              Task 8 (首页) → Task 9 (产品)
                                         ↓
                              Task 10 (关于+案例)
                                         ↓
                              Task 11 (表单+API)
                                         ↓
                              Task 12 (打磨) → Task 13 (部署)
```

任务 6 和 7 可并行。
