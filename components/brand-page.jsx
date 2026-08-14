'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import BlurText from './BlurText'
import BrandLogo from './brand-logo'

const series = [
  {
    name: '知白课程表',
    status: '已公开',
    action: '下载 Android 安装包',
    href: '/download#schedule',
    actionMuted: false,
    copy: '针对学生设计的轻量化课程管理工具，专注于当下课表与学习节律。没有社交，没有广告，只有清晰的时间。'
  },
  {
    name: '知白记账',
    status: '已公开',
    action: '下载 Android 安装包',
    href: '/download#accounting',
    actionMuted: false,
    copy: '记录收支，不只是数字的增减，而是理清生活的流向。延续极简逻辑，让每一笔开销都有迹可循。'
  }
]

const beliefs = [
  {
    title: '知白：知道哪里应该留白。',
    copy: '在数字噪音横行的时代，空白不再是缺失，而是专注的边界。我们克制功能，是为了还给用户呼吸的余地。'
  },
  {
    title: '序列：整理成可以阅读的结构。',
    copy: '信息的价值不在于堆砌，而在于连接。一个可靠的结构，能让复杂的日常变得一目了然。'
  }
]

export default function BrandPage() {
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
          const { reduce } = ctx.conditions

          // 减少动态偏好：直接置为终态，避免元素卡在隐藏状态
          if (reduce) {
            gsap.set(
              '.js-fade, .hero-line, .order-cell, .js-grow-x, .js-grow-y, .js-card, .fig-bar, .quote-card',
              { autoAlpha: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }
            )
            return
          }

          // Hero 标题、副标题、箭头错峰入场
          gsap
            .timeline()
            .from('.hero-title', { autoAlpha: 0, y: 24, duration: 0.8 })
            .from('.hero-sub', { autoAlpha: 0, y: 20 }, '-=0.5')
            .from('.hero-arrow', { autoAlpha: 0, y: 12 }, '-=0.4')

          // Hero 背景竖线从顶部生长
          gsap.from('.hero-line', {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 1,
            stagger: 0.08,
            ease: 'power3.out'
          })

          gsap.from('.order-cell', {
            autoAlpha: 0,
            scale: 0.65,
            duration: 0.65,
            ease: 'power3.out',
            stagger: { amount: 0.8, from: 'center', grid: 'auto' }
          })

          // 箭头极小幅度循环浮动，有方向不喧哗
          gsap.to('.hero-arrow', {
            y: 8,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })

          // 分隔线滚动进入时由左生长
          gsap.utils.toArray('.js-grow-x').forEach((el) => {
            gsap.from(el, {
              scaleX: 0,
              transformOrigin: 'left',
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 90%' }
            })
          })

          // 系列卡片滚动进入错峰淡入
          gsap.from('.js-card', {
            autoAlpha: 0,
            y: 28,
            stagger: 0.12,
            scrollTrigger: { trigger: '#series', start: 'top 75%' }
          })

          // Fig 01 内部条块生长
          gsap.from('.fig-bar', {
            scaleX: 0,
            transformOrigin: 'left',
            stagger: 0.1,
            duration: 0.7,
            scrollTrigger: { trigger: '#philosophy', start: 'top 70%' }
          })

          // Philosophy 文案错峰
          gsap.from('.belief-item', {
            autoAlpha: 0,
            y: 24,
            stagger: 0.15,
            scrollTrigger: { trigger: '#philosophy', start: 'top 65%' }
          })

          // CTA 竖线生长
          gsap.from('.js-grow-y', {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 0.8,
            scrollTrigger: { trigger: '.js-grow-y', start: 'top 85%' }
          })

          // 通用滚动淡入
          gsap.utils.toArray('.js-fade').forEach((el) => {
            gsap.from(el, {
              autoAlpha: 0,
              y: 24,
              scrollTrigger: { trigger: el, start: 'top 85%' }
            })
          })

          // 引言卡滚动淡入
          gsap.from('.quote-card', {
            autoAlpha: 0,
            y: 24,
            scrollTrigger: { trigger: '.quote-card', start: 'top 90%' }
          })
        }
      )

      return () => mm.revert()
    },
    { scope: container }
  )

  // 卡片 hover：箭头位移（事件回调里创建的动画需 contextSafe 包裹）
  const onCardEnter = contextSafe((e) => {
    const arrow = e.currentTarget.querySelector('.card-arrow')
    if (arrow) gsap.to(arrow, { x: 6, duration: 0.3 })
  })

  const onCardLeave = contextSafe((e) => {
    const arrow = e.currentTarget.querySelector('.card-arrow')
    if (arrow) gsap.to(arrow, { x: 0, duration: 0.3 })
  })

  return (
    <div ref={container} className="overflow-x-hidden bg-white text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e5e5e5] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-8">
          <a href="#top" className="flex items-center gap-3 text-[11px] font-medium text-black">
            <span className="block h-4 w-px bg-black" />
            <span>知白序列 / Blank Order</span>
          </a>

          <nav className="hidden items-center gap-8 text-[10px] text-[#666] md:flex">
            <a href="/" className="border-b border-black pb-1 text-black">
              Products
            </a>
            <a href="/philosophy" className="transition-colors duration-200 hover:text-black">
              Philosophy
            </a>
            <a href="/download" className="transition-colors duration-200 hover:text-black">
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

      <main id="top" className="pt-16">
        <section className="relative flex min-h-[76vh] flex-col items-center justify-center overflow-hidden bg-white px-8 py-32 text-center">
          <div className="hero-columns pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
            <div className="hero-line absolute left-[10%] top-0 h-full w-px bg-[#e5e5e5]" />
            <div className="hero-line absolute left-[30%] top-0 h-full w-px bg-[#e5e5e5]" />
            <div className="hero-line absolute left-[70%] top-0 h-full w-px bg-[#e5e5e5]" />
            <div className="hero-line absolute left-[90%] top-0 h-full w-px bg-[#e5e5e5]" />
          </div>

          <div className="order-field pointer-events-none absolute right-[-3rem] top-1/2 hidden w-[min(34vw,420px)] -translate-y-1/2 md:block" aria-hidden="true">
            <div className="order-field-grid">
              {Array.from({ length: 56 }).map((_, index) => (
                <span
                  key={index}
                  className={`order-cell ${
                    index % 13 === 0 || index === 31 || index === 46 ? 'order-cell-active' : ''
                  }`}
                />
              ))}
            </div>
            <span className="order-scan" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <BlurText
              as="h1"
              text="让秩序自然出现"
              animateBy="chars"
              delay={38}
              direction="top"
              stepDuration={0.42}
              className="hero-title justify-center text-[clamp(3rem,7vw,4rem)] font-extrabold leading-none tracking-[-0.04em] text-black"
            />
            <p className="hero-sub mx-auto mt-6 max-w-xl text-sm leading-7 text-[#666]">
              把零碎的信息排好，让工具回归纸张、格线与书签的克制。
            </p>
            <div className="mt-12 flex justify-center">
              <span className="hero-arrow text-3xl leading-none text-black">↓</span>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1200px] px-8">
          <div className="order-line js-grow-x" />
        </div>

        <section id="series" className="mx-auto w-full max-w-[1200px] px-8 py-32">
          <div className="mb-8 js-fade">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#666]">The Series</span>
            <h2 className="mt-2 text-[clamp(2rem,5vw,2.5rem)] font-semibold leading-none tracking-[-0.03em] text-black">
              知白序列
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {series.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={onCardEnter}
                onMouseLeave={onCardLeave}
                className="js-card blank-border hover-lift flex min-h-[320px] flex-col justify-between bg-white p-8"
              >
                <div>
                  <div className="mb-12 flex items-start justify-between gap-4">
                    <h3 className="text-[1.25rem] font-medium leading-snug tracking-[-0.02em] text-black">
                      {item.name}
                    </h3>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold ${
                        item.actionMuted ? 'bg-[#e2e2e2] text-[#666]' : 'bg-black text-white'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="max-w-[32ch] text-sm leading-7 text-[#666]">{item.copy}</p>
                </div>

                <div
                  className={`mt-8 flex items-center gap-2 text-[10px] font-bold tracking-[0.08em] ${
                    item.actionMuted ? 'text-[#666]' : 'text-black'
                  }`}
                >
                  <span>{item.action}</span>
                  {!item.actionMuted ? <span className="card-arrow inline-block text-sm">→</span> : null}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="philosophy" className="overflow-hidden border-y border-[#e5e5e5] bg-[#f5f5f5] py-32">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-24 px-8 md:flex-row">
            <div className="w-full md:w-1/2">
              <div className="blank-border relative aspect-square w-full bg-white">
                <div className="absolute left-8 top-8 text-[9px] uppercase tracking-[0.12em] text-[#666]">
                  Fig 01. Grid system
                </div>

                <div className="flex h-full items-center justify-center p-12">
                  <div className="flex h-3/4 w-3/4 gap-4">
                    <div className="flex flex-1 flex-col gap-4 border-r border-[#e5e5e5] pr-4">
                      <div className="h-1/4 border-b border-[#e5e5e5]" />
                      <div className="flex-1 bg-[#f9f9f9]" />
                    </div>

                    <div className="flex flex-1 flex-col gap-8 py-12">
                      <div className="fig-bar h-2 w-full bg-black" />
                      <div className="fig-bar h-2 w-2/3 bg-[#e5e5e5]" />
                      <div className="fig-bar h-2 w-full bg-[#e5e5e5]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <span className="block text-[10px] text-[#666]">Philosophy</span>
              <div className="mt-8 space-y-12">
                {beliefs.map((item) => (
                  <article key={item.title} className="belief-item vertical-rhythm pl-8">
                    <h3 className="text-[clamp(1.8rem,4vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-black">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-[34ch] text-sm leading-7 text-[#666]">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-8 py-48 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="js-fade text-[clamp(2.2rem,5vw,3rem)] font-semibold leading-tight tracking-[-0.03em] text-black">
              不催促，不焦虑，不强求。
              <br />
              一个清楚的入口，一个可靠的结构。
            </h2>
            <div className="js-grow-y mx-auto my-12 h-16 w-px bg-black" />
            <a
              href="/showcase"
              className="inline-flex min-h-12 items-center justify-center bg-black px-12 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-opacity duration-200 hover:opacity-90"
            >
              Explore the system
            </a>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-8 pb-32">
          <div className="relative h-[500px] w-full overflow-hidden">
            <img
              alt="明亮室内建筑空间中的秩序感光影"
              className="h-full w-full border border-[#e5e5e5] object-cover grayscale brightness-110 contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKaNhPu3nQ-Cg8Xg64BXDlme8d8pq1OTyQflQf4p2SFuDEK-hCM2WqILuYzGdT9LFlEysCpPF5TCWNDe_1Bh27rltu7uUuGGgAigmTZoYlTxUuLkmq92lbLk1On8MhzTnfaVXkAZxJ1abqy3q6LXv7YDXT4i9wkWEYv8tSI5h8-bqb0Pq-cH4kstU63zzaKXloquF9unJhGqwk0WVzJzVImxHHfnqZvwtWlo-OUfcRYdlTHLLlWPcK0IrzvqozmX4HOeOSunw7rJIX"
            />

            <div className="quote-card blank-border absolute bottom-8 right-8 max-w-sm bg-white/90 p-8 backdrop-blur-sm">
              <p className="text-sm italic leading-7 text-black">
                “Simplicity is the ultimate sophistication, but order is the foundation upon which it stands.”
              </p>
            </div>
          </div>
        </section>

        <div className="bg-black py-4 text-center text-[10px] font-semibold tracking-[0.12em] text-white">
          Now available: 知白课程表 · 知白记账
        </div>

        <footer id="download" className="border-t border-[#e5e5e5] bg-[#f3f3f4]">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-6 px-8 py-8 md:flex-row">
            <div className="flex flex-col items-center gap-1 md:items-start">
              <span className="text-[10px] font-bold tracking-[0.08em] text-black">知白序列 BLANK ORDER</span>
              <span className="text-[11px] text-[#666]">© 2024 知白序列 Blank Order. All rights reserved.</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] text-[#666]">
              <a href="#" className="underline underline-offset-2 transition-colors duration-200 hover:text-black">
                Privacy Policy
              </a>
              <a href="#" className="underline underline-offset-2 transition-colors duration-200 hover:text-black">
                Terms of Service
              </a>
              <a href="#" className="underline underline-offset-2 transition-colors duration-200 hover:text-black">
                Contact
              </a>
              <a href="#" className="underline underline-offset-2 transition-colors duration-200 hover:text-black">
                Twitter
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
