'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

const products = [
  {
    id: 'schedule',
    name: '知白课程表',
    label: 'Blank Schedule',
    href: '/downloads/Curriculum.apk',
    filename: 'ZhibaiSchedule.apk',
    copy: '轻量、本地优先的课程表工具，围绕今日课程、周次与节次保持清楚。',
    button: '下载课程表 Android 安装包'
  },
  {
    id: 'accounting',
    name: '知白记账',
    label: 'Blank Accounting',
    href: '/downloads/ZhibaiAccounting.apk',
    filename: 'ZhibaiAccounting.apk',
    copy: '面向日常收支记录的极简记账工具，用分类和回看理清生活流向。',
    button: '下载记账 Android 安装包'
  }
]

export default function DownloadPage() {
  const container = useRef(null)

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          animate: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)'
        },
        (ctx) => {
          if (ctx.conditions.reduce) {
            gsap.set('.dl-hero, .dl-item', { autoAlpha: 1, y: 0 })
            return
          }

          gsap
            .timeline()
            .from('.dl-hero', { autoAlpha: 0, y: 24, duration: 0.8 })
            .from('.dl-item', { autoAlpha: 0, y: 28, stagger: 0.15 }, '-=0.3')
        }
      )

      return () => mm.revert()
    },
    { scope: container }
  )

  const onDownloadEnter = contextSafe((e) => {
    gsap.to(e.currentTarget, { scale: 1.015, duration: 0.3 })
  })

  const onDownloadLeave = contextSafe((e) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.3 })
  })

  return (
    <div ref={container} className="min-h-screen bg-white text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e5e5e5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-8">
          <a href="/" className="text-[11px] font-medium text-black">
            知白序列 / Blank Order
          </a>

          <nav className="hidden items-center gap-8 text-[10px] text-[#666] md:flex">
            <a href="/" className="transition-colors duration-200 hover:text-black">
              Products
            </a>
            <a href="/philosophy" className="transition-colors duration-200 hover:text-black">
              Philosophy
            </a>
            <a href="/download" className="border-b border-black pb-1 text-black">
              Download
            </a>
          </nav>

          <a
            href="/partners"
            className="inline-flex min-h-9 items-center justify-center bg-black px-5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-opacity duration-200 hover:opacity-90"
          >
            Join us
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-8 pb-24 pt-16">
        <section className="relative flex min-h-[420px] w-full items-center justify-center border-b border-[#e5e5e5]">
          <h1 className="dl-hero text-center text-[clamp(2rem,3.4vw,3.25rem)] font-semibold tracking-[-0.03em] text-black">
            让秩序在指尖流转。
            <br />
            <span className="text-[#666]">Let order flow at your fingertips.</span>
          </h1>
        </section>

        <section className="mt-14 w-full">
          <div className="grid gap-8 md:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.name}
                id={product.id}
                className="dl-item blank-border scroll-mt-24 flex min-h-[360px] flex-col justify-between bg-white px-8 py-10 sm:px-10 sm:py-12"
              >
                <div>
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <h2 className="text-[clamp(1.7rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-black">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666]">
                        {product.label}
                      </p>
                    </div>
                    <span className="shrink-0 bg-black px-2 py-1 text-[10px] font-bold text-white">Android</span>
                  </div>

                  <p className="mt-14 max-w-[30ch] text-sm leading-7 text-[#555]">{product.copy}</p>
                </div>

                <div className="mt-10">
                  <a
                    href={product.href}
                    download={product.filename}
                    onMouseEnter={onDownloadEnter}
                    onMouseLeave={onDownloadLeave}
                    className="flex min-h-16 w-full items-center justify-center bg-black px-6 text-center text-sm font-semibold tracking-[-0.01em] text-white transition-opacity duration-200 hover:opacity-90"
                  >
                    {product.button} →
                  </a>
                  <p className="mt-4 text-xs leading-6 text-[#666]">安装包通过本站静态资源提供，适用于 Android 平台。</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
