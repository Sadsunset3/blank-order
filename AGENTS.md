# AGENTS.md

本项目允许使用 React Bits 组件库，但 React Bits 不是作为普通 npm 包整体安装，而是通过 shadcn 按组件添加。

已安装组件：
- components/BlurText.jsx

使用规则：
1. 优先复用已有 React Bits 组件。
2. 新增 React Bits 组件时，使用 pnpm dlx shadcn@latest add @react-bits/组件名-TS-TW。
3. 不要使用 npm install。
4. 所有包管理统一使用 pnpm。
5. React Bits 组件必须符合知白序列设计语言：黑白灰、留白、克制、低负担交互。
6. 不允许使用大面积炫彩渐变、粒子背景、高频闪烁动画。
7. 每次改完必须运行 pnpm build。
