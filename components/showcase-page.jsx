'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import BlurText from './BlurText'

const clutter = [
  { text: '09:00 早课', x: -36, y: -28, r: -14, s: 1.04 },
  { text: '未读 47', x: 24, y: -34, r: 10, s: 0.92 },
  { text: '会议 / 14:30', x: -4, y: -18, r: 4, s: 1.12 },
  { text: '待办 x12', x: 38, y: -7, r: -8, s: 0.98 },
  { text: '提醒', x: -42, y: 5, r: 14, s: 0.82 },
  { text: '账单 1,280', x: 7, y: 8, r: -3, s: 1.08 },
  { text: '第 7 周 / 周三', x: -27, y: 22, r: -10, s: 1 },
  { text: '草稿 3', x: 30, y: 26, r: 11, s: 0.86 },
  { text: 'TODO', x: -14, y: 36, r: 6, s: 1.16 },
  { text: '通知 99+', x: 18, y: 38, r: -13, s: 0.94 },
  { text: '截止 今天', x: -44, y: -6, r: 8, s: 0.88 },
  { text: '5 个标签', x: 44, y: 14, r: -6, s: 1.04 },
  { text: '临时变动', x: -8, y: 31, r: -18, s: 0.9 },
  { text: '导入失败', x: 33, y: -23, r: 18, s: 0.84 }
]

const reconstructed = [
  { key: 'TODAY', value: '今日', detail: '当前要处理的事' },
  { key: 'WEEK', value: '周次', detail: '时间回到位置' },
  { key: 'SLOT', value: '节次', detail: '重复结构对齐' },
  { key: 'NEXT', value: '继续', detail: '下一步不打断' }
]

const rails = ['结构', '比例', '节律', '留白', '判断', '继续']

export default function ShowcasePage() {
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
            gsap.set('.stage-overload, .stage-break', { autoAlpha: 0 })
            gsap.set('.stage-order, .recon-item, .quiet-slab', { autoAlpha: 1, y: 0, scale: 1 })
            return
          }

          gsap.set('.clutter-chip', {
            xPercent: -50,
            yPercent: -50,
            rotation: (i) => clutter[i].r,
            scale: (i) => clutter[i].s
          })
          gsap.set('.stage-break', { autoAlpha: 0, scale: 1.32 })
          gsap.set('.stage-order', { autoAlpha: 0 })
          gsap.set('.recon-item', { autoAlpha: 0, y: 44, scale: 0.98 })

          gsap
            .timeline()
            .from('.showcase-kicker', { autoAlpha: 0, y: 14, duration: 0.45 })
            .from('.showcase-sub', { autoAlpha: 0, y: 14, duration: 0.55 }, '-=0.2')
            .from('.showcase-rail span', { autoAlpha: 0, y: 12, stagger: 0.05, duration: 0.38 }, '-=0.15')

          gsap.to('.clutter-float', {
            y: '+=9',
            duration: 1.9,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: { each: 0.1, from: 'random' }
          })

          gsap.to('.quiet-slab', {
            yPercent: -5,
            duration: 5.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: { amount: 0.9 }
          })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.showcase-stage',
              start: 'top top',
              end: '+=2700',
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true
            }
          })

          tl.to('.clutter-chip', {
            x: (i) => (clutter[i].x < 0 ? -1 : 1) * window.innerWidth * 0.68,
            y: (i) => (clutter[i].y < 0 ? -1 : 1) * window.innerHeight * 0.68,
            rotation: (i) => clutter[i].r * 7,
            scale: 0.24,
            autoAlpha: 0,
            ease: 'power4.in',
            stagger: { each: 0.018, from: 'center' }
          })
            .to('.stage-break', { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' }, '<0.06')
            .fromTo(
              '.break-slice',
              { scaleX: 0, transformOrigin: 'center' },
              { scaleX: 1, duration: 0.38, ease: 'power4.inOut' },
              '<0.04'
            )
            .to('.break-word', { letterSpacing: '0.02em', duration: 0.55, ease: 'expo.out' }, '<')
            .to('.stage-break', { autoAlpha: 0, scale: 0.7, duration: 0.44, ease: 'power2.in' }, '+=0.2')
            .to('.stage-order', { autoAlpha: 1, duration: 0.34 }, '<')
            .to(
              '.recon-item',
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, ease: 'power4.out', stagger: 0.1 },
              '<0.08'
            )
            .from('.order-rule', { scaleX: 0, transformOrigin: 'left', duration: 0.55, ease: 'power3.out' }, '<0.2')
            .from('.order-statement', { autoAlpha: 0, y: 22, duration: 0.5 }, '-=0.12')

          return () => tl.kill()
        }
      )

      return () => mm.revert()
    },
    { scope: container }
  )

  return (
    <div ref={container} className="bg-white text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e5e5e5] bg-white/90 backdrop-blur-md">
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
            className="inline-flex min-h-9 items-center justify-center bg-black px-5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-opacity duration-200 hover:opacity-90"
          >
            Join us
          </a>
        </div>
      </header>

      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-8 pb-14 pt-32">
        <div className="quiet-slab absolute right-[8vw] top-[18vh] hidden h-28 w-28 bg-black md:block" />
        <div className="quiet-slab absolute bottom-[18vh] right-[22vw] hidden h-2 w-56 bg-black md:block" />
        <div className="quiet-slab absolute bottom-[-7vh] left-[-5vw] h-[28vh] w-[36vw] border border-[#dedede] bg-[#f7f7f7]" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] gap-16 md:grid-cols-[minmax(0,0.95fr)_minmax(260px,0.45fr)] md:items-start">
          <div>
            <span className="showcase-kicker block text-[10px] uppercase tracking-[0.24em] text-[#666]">
              The System Showcase
            </span>
            <BlurText
              as="h1"
              text="把噪声压成秩序"
              animateBy="chars"
              delay={36}
              direction="top"
              stepDuration={0.4}
              className="mt-8 max-w-[720px] text-[clamp(2.75rem,7vw,6.25rem)] font-black leading-[0.98] tracking-[-0.04em] text-black"
            />
          </div>

          <p className="showcase-sub max-w-[28rem] pt-2 text-sm leading-8 text-[#555] md:pt-16">
            当信息挤到眼前，知白先帮你分辨轻重，再把下一步放回清楚的位置。
          </p>
        </div>

        <div className="showcase-rail relative z-10 mx-auto flex w-full max-w-[1200px] flex-wrap gap-2 border-t border-black pt-4">
          {rails.map((item) => (
            <span key={item} className="bg-black px-3 py-1 text-[11px] text-white">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="showcase-stage relative h-screen w-full overflow-hidden bg-white">
        <div className="stage-overload absolute inset-0">
          <div className="absolute left-1/2 top-8 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-[#999]">
            Act 01 / 信息过载
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#eeeeee_1px,transparent_1px),linear-gradient(to_bottom,#eeeeee_1px,transparent_1px)] bg-[size:72px_72px] opacity-60" />
          {clutter.map((item) => (
            <span
              key={item.text}
              className="clutter-chip absolute"
              style={{ left: `calc(50% + ${item.x}vw)`, top: `calc(50% + ${item.y}vh)` }}
            >
              <span className="clutter-float blank-border block whitespace-nowrap bg-white px-5 py-3 text-[13px] font-semibold text-black">
                {item.text}
              </span>
            </span>
          ))}
        </div>

        <div className="stage-break absolute inset-0 flex items-center justify-center bg-white">
          <div className="break-slice absolute left-0 top-1/2 h-[2px] w-full bg-black" />
          <span className="break-word text-[clamp(4.2rem,16vw,11rem)] font-black leading-none tracking-[-0.04em] text-black">
            切开
          </span>
        </div>

        <div className="stage-order absolute inset-0 flex flex-col items-center justify-center px-8">
          <div className="absolute left-1/2 top-8 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-[#999]">
            Act 03 / 清楚重构
          </div>

          <div className="grid w-full max-w-[960px] grid-cols-1 gap-px bg-black md:grid-cols-4">
            {reconstructed.map((item) => (
              <div key={item.key} className="recon-item flex min-h-[260px] flex-col justify-between bg-white p-7">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#777]">{item.key}</span>
                <div>
                  <span className="block text-[clamp(2rem,4.8vw,3.8rem)] font-black leading-none tracking-[-0.04em] text-black">
                    {item.value}
                  </span>
                  <span className="mt-5 block max-w-[15ch] text-sm leading-7 text-[#555]">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="order-rule mt-12 h-px w-full max-w-[960px] bg-black" />

          <p className="order-statement mt-8 max-w-2xl text-center text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold leading-relaxed tracking-[-0.02em] text-black">
            知白序列不替你管理人生。
            <br />
            它只把眼前的信息排顺。
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1200px] gap-16 px-8 py-36 md:grid-cols-[0.65fr_1fr] md:items-end">
        <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1] tracking-[-0.04em]">
          安静，
          <br />
          但不空。
        </h2>
        <div>
          <p className="max-w-lg text-base leading-8 text-[#555]">
            冲击力不一定来自大字。它也可以来自留白、停顿、切换和黑白关系。知白序列把页面从噪声里拎出来，让结构自己站住。
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/download"
              className="inline-flex min-h-12 items-center justify-center bg-black px-10 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-opacity duration-200 hover:opacity-90"
            >
              下载课程表
            </a>
            <a
              href="/philosophy"
              className="inline-flex min-h-12 items-center justify-center border border-[#d8d8d8] px-10 text-[10px] font-semibold uppercase tracking-[0.12em] text-black transition-colors duration-200 hover:border-black"
            >
              Philosophy
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
