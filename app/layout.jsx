import './globals.css'

export const metadata = {
  title: '知白序列 / Blank Order',
  description: '知白序列是一个品牌设计语言站点，服务于一组本地优先、简单纯粹的个人工具。'
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
