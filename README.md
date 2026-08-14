# 知白序列 / Blank Order

> 把零碎的信息排好，让工具回归纸张、格线与书签的克制。

知白序列（Blank Order）是一套系列品牌设计语言，服务于一组本地优先、轻量、低负担的个人工具。本仓库是这套语言的品牌站，负责说明它是什么、服务什么样的产品、目前已经落地了什么，以及后续还会如何扩展。

它不是课程表 App 本体，也不是某个产品的营销落地页。它把页面从噪声里拎出来，让结构自己站住。

## 站点内容

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/` | Products | 品牌首页：知白序列是什么，当前公开作品 |
| `/showcase` | Showcase | 系统演示：信息过载 → 切开 → 清楚重构 |
| `/philosophy` | Philosophy | 理念：结构、比例、节奏、内容判断 |
| `/download` | Download | 下载入口：知白课程表、知白记账 |
| `/partners` | Join us | 同行者招募与合作方向 |

当前公开作品：

- **知白课程表（Blank Schedule）**——针对学生设计的轻量化课程管理工具，没有社交，没有广告，只有清晰的时间。
- **知白记账（Blank Accounting）**——面向日常收支的极简记账工具，用分类和回看理清生活流向。

官方保留方向：知白记账。后续扩展方向：知白安排、知白便签、知白校历、知白学期、知白导入。差异来自任务，不来自品牌断裂。

## 技术栈

- **Next.js 15** + **React 19**（App Router，`'use client'` 组件）
- **Tailwind CSS 3**，OKLCH 颜色 token（黑灰白主配色）
- **GSAP**（`ScrollTrigger` + `useGSAP`），短、轻、有方向的动效
- **Motion**（`motion/react`，React Bits 的 `BlurText` 组件依赖）
- **pnpm** 统一包管理；React Bits 组件按需通过 shadcn 添加

## 快速开始

```bash
pnpm install
pnpm dev       # 开发
pnpm build     # 生产构建
pnpm start     # 生产运行
```

> 本项目统一使用 pnpm，请勿使用 `npm install`。每次改动后运行 `pnpm build` 确认构建通过。

## 设计语言

- 主配色：黑、灰、白（OKLCH）。品牌感来自结构、比例和内容判断，不依赖彩色。
- 字体：清楚、稳定的中文无衬线，控制在 1–2 组。
- 动效：轻、短、有方向，优先 `transform` / `opacity`，尊重 `prefers-reduced-motion`。
- 文案：直接、清楚、克制，像一个整理清楚的助手，不像一个营销角色。

完整的视觉与交互规范见 [DESIGN.md](./DESIGN.md)，产品定位见 [PRODUCT.md](./PRODUCT.md)。

## 目录结构

```
app/                    # 路由页面
components/             # 页面组件与共享组件（BlurText、BrandLogo）
lib/                    # GSAP 统一注册（全站只注册一次插件）
public/downloads/       # Android 安装包（静态资源）
```

## 维护约定

- 所有包管理统一使用 pnpm，不使用 npm install。
- React Bits 组件通过 `pnpm dlx shadcn@latest add @react-bits/组件名-TS-TW` 按组件添加。
- 新组件必须符合知白序列设计语言：黑白灰、留白、克制、低负担交互。
- 提交前运行 `pnpm build`。
