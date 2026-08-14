'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// 全站只注册一次插件
gsap.registerPlugin(useGSAP, ScrollTrigger)

// 全站统一的动效默认值：短、轻、有方向
gsap.defaults({ duration: 0.6, ease: 'power2.out' })

export { gsap, ScrollTrigger, useGSAP }
