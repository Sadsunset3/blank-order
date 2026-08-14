'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

const roles = [
  {
    icon: '✎',
    title: '设计者',
    copy: '关注留白、比例、节奏与层级，让设计服务于内容，而不是抢走注意力。'
  },
  {
    icon: '◇',
    title: '开发者与思考者',
    copy: '偏好轻量、稳定、可靠，从干净的视图与计算结构中获得真实成就感。'
  },
  {
    icon: '◰',
    title: '长期使用者',
    copy: '愿意提出真实反馈，陪伴产品持续生长，共同建立长期的信任关系。'
  }
]

const agree = ['把零碎信息排顺', '设计服务结构', '本地优先，隐私可控', '产品的长期维护']

const refuse = ['制造焦虑的关注流', '强行的功能堆叠', '锁死体验的增长', '过度学习的成本']

const blueprint = ['知白课程表', '知白记账', '知白校历', '知白学期', '知白导入']

export default function PartnersPage() {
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
            gsap.set('.js-fade, .role-card, .js-grow-y', { autoAlpha: 1, scaleY: 1, y: 0 })
            return
          }

          gsap
            .timeline()
            .from('.hero-title', { autoAlpha: 0, y: 24, duration: 0.8 })
            .from('.hero-sub', { autoAlpha: 0, y: 20 }, '-=0.5')

          gsap.from('.role-card', {
            autoAlpha: 0,
            y: 28,
            stagger: 0.12,
            scrollTrigger: { trigger: '.roles-grid', start: 'top 80%' }
          })

          gsap.from('.js-grow-y', {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 0.8,
            scrollTrigger: { trigger: '.js-grow-y', start: 'top 85%' }
          })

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

  const onCtaEnter = contextSafe((e) => {
    const arrow = e.currentTarget.querySelector('.cta-arrow')
    if (arrow) gsap.to(arrow, { x: 6, duration: 0.3 })
  })

  const onCtaLeave = contextSafe((e) => {
    const arrow = e.currentTarget.querySelector('.cta-arrow')
    if (arrow) gsap.to(arrow, { x: 0, duration: 0.3 })
  })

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
            <a href="/philosophy" className="transition-colors duration-200 hover:text-black">
              Philosophy
            </a>
            <a href="/download" className="transition-colors duration-200 hover:text-black">
              Download
            </a>
          </nav>

          <a
            href="/partners"
            className="inline-flex min-h-9 items-center justify-center border-b border-black pb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-black"
          >
            Join us
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-8 pb-32 pt-[120px]">
        <section className="border-b border-[#e5e5e5] pb-24 pt-12">
          <h1 className="hero-title max-w-[640px] text-[clamp(2.4rem,5.5vw,3.5rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-black">
            寻找同行者 / 星光伙伴
          </h1>
          <p className="hero-sub mt-6 max-w-[560px] text-sm leading-8 text-[#666]">
            我们相信，好的个人工具不该制造紧张，而应该把紧张整理顺。无论你带来的是一个想法，一份热爱，还是一份坚持，我们都欢迎你的加入。
          </p>
        </section>

        <section className="mt-24">
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[#666]">The Constellation</span>
          <div className="roles-grid mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {roles.map((role) => (
              <article key={role.title} className="role-card blank-border hover-lift flex min-h-[230px] flex-col bg-white p-8">
                <span className="text-xl leading-none text-black" aria-hidden="true">
                  {role.icon}
                </span>
                <h3 className="mt-6 text-[1.15rem] font-medium tracking-[-0.02em] text-black">{role.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#666]">{role.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-28">
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[#666]">What We Believe (The Values)</span>
          <div className="mt-8 grid grid-cols-1 gap-12 border-t border-[#e5e5e5] pt-10 md:grid-cols-2 md:gap-16">
            <div className="js-fade">
              <h3 className="text-[1.1rem] font-medium tracking-[-0.02em] text-black">我们认同的事</h3>
              <ul className="mt-6 space-y-3">
                {agree.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#666]">
                    <span className="h-1.5 w-1.5 shrink-0 bg-black" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="js-fade">
              <h3 className="text-[1.1rem] font-medium tracking-[-0.02em] text-black">我们不想做的</h3>
              <ul className="mt-6 space-y-3">
                {refuse.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#666]">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#cfc4c5]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-28">
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[#666]">The Sequence &amp; Collaboration</span>
          <div className="mt-8 flex flex-col gap-12 md:flex-row md:items-center md:gap-16">
            <div className="w-full md:w-1/2">
              <div className="relative h-[360px] w-full overflow-hidden border border-[#e5e5e5] bg-white">
                <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="absolute inset-0 flex items-end gap-3 p-10" aria-hidden="true">
                  <div className="h-1/3 w-full bg-black/80" />
                  <div className="h-2/3 w-full bg-black/50" />
                  <div className="h-1/2 w-full bg-black/70" />
                  <div className="h-3/4 w-full bg-[#cfc4c5]" />
                  <div className="h-2/5 w-full bg-black/60" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-black">知白序列蓝图</h3>
              <p className="mt-4 text-sm leading-7 text-[#666]">{blueprint.join(' · ')}</p>

              <h3 className="mt-10 text-[1.15rem] font-medium tracking-[-0.02em] text-black">为什么需要你</h3>
              <p className="mt-4 max-w-[42ch] text-sm leading-7 text-[#666]">
                知白序列是一组正在生长的工具，每一个真实需求与细节调整，都会影响它之后的样子。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-28 flex flex-col items-center py-16 text-center">
          <h2 className="js-fade max-w-2xl text-[clamp(1.8rem,4vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] text-black">
            不需要一开始就很完整，只要你愿意认真对待。
          </h2>
          <div className="js-grow-y my-10 h-14 w-px bg-black" />
          <a
            href="mailto:hello@blankorder.app?subject=成为知白序列同行者"
            onMouseEnter={onCtaEnter}
            onMouseLeave={onCtaLeave}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-black px-12 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-opacity duration-200 hover:opacity-90"
          >
            成为同行者
            <span className="cta-arrow inline-block">→</span>
          </a>
        </section>
      </main>

      <footer className="border-t border-[#e5e5e5] bg-white px-8 py-8">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-2 text-center">
          <p className="text-sm text-black">白色是起点，也是无限可能。</p>
          <p className="text-[11px] tracking-[0.04em] text-[#666]">White is the starting point, and infinite possibility.</p>
        </div>
        <div className="mx-auto mt-6 flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-[#e5e5e5] pt-6 md:flex-row">
          <span className="text-[11px] text-[#666]">© 2024 Blank Order. Order as Rhythm.</span>
          <nav className="flex items-center gap-6 text-[11px] text-[#666]">
            <a href="#" className="transition-colors duration-200 hover:text-black">
              Privacy
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-black">
              Terms
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
