'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import BlurText from './BlurText'

const beliefs = [
  {
    index: '01',
    title: '结构 / Structure',
    copy: '信息不是被堆在一起，而是被整理成可以阅读、可以判断、可以继续使用的结构。A framework that holds meaning, not noise.'
  },
  {
    index: '02',
    title: '比例 / Proportion',
    copy: '重要与次要之间，应该有物理视觉上的绝对鸿沟。Weight and volume are assigned strictly by utility, creating inherent visual hierarchy.'
  },
  {
    index: '03',
    title: '节奏 / Rhythm',
    copy: '阅读的停顿，交互的预期。每一次滚动都在预料之中。The predictability of space creates a cadence that calms the mind.'
  },
  {
    index: '04',
    title: '内容判断 / Content Judgment',
    copy: '界面退后，内容向前。工具的最高境界是让人忘记工具的存在。The interface recedes entirely to let the user’s intent take the absolute forefront.'
  }
]

const tags = ['Local-first', 'Lightweight', 'Trusted', 'Low-burden']

const calibrationRows = [
  { label: 'Structure', width: '84%' },
  { label: 'Proportion', width: '58%' },
  { label: 'Rhythm', width: '72%' },
  { label: 'Judgment', width: '46%' }
]

export default function PhilosophyPage() {
  const container = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          animate: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)'
        },
        (ctx) => {
          if (ctx.conditions.reduce) {
            gsap.set('.js-fade, .js-stagger, .philosophy-panel, .principle-mark, .calibration-fill', {
              autoAlpha: 1,
              scaleX: 1,
              y: 0
            })
            return
          }

          // Hero 标题、副标题、背景网格入场
          gsap
            .timeline()
            .from('.hero-grid', { autoAlpha: 0, duration: 1 })
            .from('.philosophy-panel', { autoAlpha: 0, y: 28, duration: 0.8, ease: 'power3.out' }, '-=0.7')
            .from('.principle-mark', { autoAlpha: 0, scale: 0.72, stagger: 0.06, duration: 0.5 }, '-=0.55')
            .from('.hero-sub', { autoAlpha: 0, y: 20 }, '-=0.45')

          gsap.from('.calibration-fill', {
            scaleX: 0,
            transformOrigin: 'left',
            stagger: 0.1,
            duration: 0.9,
            ease: 'power3.out'
          })

          gsap.to('.principle-mark', {
            y: -4,
            duration: 4.5,
            stagger: { amount: 1.2 },
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })

          // 信念卡片滚动进入错峰
          gsap.from('.belief-card', {
            autoAlpha: 0,
            y: 28,
            stagger: 0.12,
            scrollTrigger: { trigger: '.beliefs-grid', start: 'top 78%' }
          })

          // 通用滚动淡入
          gsap.utils.toArray('.js-fade').forEach((el) => {
            gsap.from(el, {
              autoAlpha: 0,
              y: 24,
              scrollTrigger: { trigger: el, start: 'top 85%' }
            })
          })
        }
      )

      return () => mm.revert()
    },
    { scope: container }
  )

  return (
    <div ref={container} className="min-h-screen bg-[#f9f9f9] text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e5e5e5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-8">
          <a href="/" className="text-[11px] font-medium text-black">
            知白序列 / Blank Order
          </a>

          <nav className="hidden items-center gap-8 text-[10px] text-[#666] md:flex">
            <a href="/" className="transition-colors duration-200 hover:text-black">
              Products
            </a>
            <a href="/philosophy" className="border-b border-black pb-1 text-black">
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

      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-y-[120px] px-8 pb-32 pt-[120px]">
        <section className="relative grid w-full gap-12 border-b border-[#e5e5e5] pb-32 pt-16 md:grid-cols-[minmax(0,1fr)_minmax(320px,440px)] md:items-center">
          <div className="hero-grid grid-bg pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
          <div>
            <BlurText
              as="h1"
              text="知白理念 Philosophy"
              animateBy="chars"
              delay={32}
              direction="top"
              stepDuration={0.4}
              className="hero-title max-w-[650px] text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-black"
            />
            <p className="hero-sub mt-6 max-w-[600px] text-[1rem] leading-8 text-[#666]">
              知白，不是追求空，而是知道哪里应该留白。
              <br />
              Blankness is not emptiness; it is the deliberate preservation of space.
            </p>
          </div>

          <div className="philosophy-panel blank-border relative overflow-hidden bg-white p-6" aria-hidden="true">
            <div className="mb-10 flex items-start justify-between gap-6">
              <span className="text-[11px] text-[#666]">Principle calibration</span>
              <span className="h-8 w-px bg-black" />
            </div>

            <div className="principle-map relative mb-10 aspect-square border border-[#e5e5e5]">
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  className={`principle-mark ${
                    index === 6 || index === 13 || index === 18 ? 'principle-mark-strong' : ''
                  }`}
                />
              ))}
              <span className="principle-axis principle-axis-x" />
              <span className="principle-axis principle-axis-y" />
            </div>

            <div className="space-y-4">
              {calibrationRows.map((row) => (
                <div key={row.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
                  <span className="text-[11px] text-[#666]">{row.label}</span>
                  <span className="h-px bg-[#e5e5e5]">
                    <span className="calibration-fill block h-px bg-black" style={{ width: row.width }} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mb-8 flex items-center gap-4 js-fade">
            <span className="text-[#666]">◫</span>
            <h2 className="text-[10px] uppercase tracking-[0.16em] text-[#666]">The Design Beliefs</h2>
          </div>

          <div className="beliefs-grid grid grid-cols-1 border border-[#e5e5e5] bg-white md:grid-cols-2">
            {beliefs.map((item, index) => (
              <article
                key={item.title}
                className={`belief-card flex min-h-[270px] flex-col gap-4 p-8 ${
                  index % 2 === 0 ? 'md:border-r md:border-[#e5e5e5]' : ''
                } ${index < 2 ? 'border-b border-[#e5e5e5]' : ''}`}
              >
                <span className="text-[12px] text-[#666]">{item.index}</span>
                <h3 className="text-[clamp(1.7rem,3vw,2rem)] font-medium tracking-[-0.02em] text-black">{item.title}</h3>
                <p className="mt-auto max-w-[46ch] text-sm leading-8 text-[#666]">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8 border-t border-[#e5e5e5] pt-8 md:flex-row js-fade">
          <div className="w-full md:w-1/3">
            <h2 className="text-[clamp(1.8rem,4vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-black">
              品牌承诺
              <br />
              Brand Promise
            </h2>
          </div>

          <div className="w-full md:w-2/3">
            <div className="mb-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="bg-[#f5f5f5] px-3 py-1 text-[12px] text-[#666]">
                  {tag}
                </span>
              ))}
            </div>

            <p className="max-w-[500px] text-[1rem] leading-8 text-black">
              我们不承诺变得更高效，我们只负责让当下这一步整理好。
            </p>
            <p className="mt-4 max-w-[500px] text-sm leading-8 text-[#666]">
              In an era of overwhelming features, we choose restraint. We do not promise hyper-productivity; we ensure that the task immediately in front of you is perfectly structured and unburdened by distraction.
            </p>
          </div>
        </section>

        <section className="flex justify-center py-20">
          <blockquote className="js-fade max-w-[800px] border-l-2 border-black pl-4 text-[clamp(1.8rem,4vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-black">
            "让信息更清楚，让使用更轻，让继续更容易。"
            <footer className="mt-4 text-[10px] uppercase tracking-[0.16em] text-[#666]">
              — The core directive of Blank Order
            </footer>
          </blockquote>
        </section>
      </main>

      <footer className="border-t border-[#e5e5e5] bg-white px-8 py-6">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-black">
            © 2024 知白序列 Blank Order. Structure, Proportion, Rhythm.
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-[11px] text-[#666]">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Twitter</a>
            <a href="https://github.com/Sadsunset3" target="_blank" rel="noopener noreferrer">
              Github
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
