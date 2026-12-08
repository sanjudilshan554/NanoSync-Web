// One master scroll timeline for the 3D scene, plus the text reveals and the page-load intro.
// The timeline is measured in pixels of scroll: each pose change happens while the next section scrolls
// into view, so the 3D always matches the text on screen, and scrolling back reverses everything.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useLayoutEffect } from 'react'
import { motion, POSES, target, type Layout } from '../three/store'

gsap.registerPlugin(ScrollTrigger)

export const SECTION_IDS = ['home', 'features', 'gallery', 'download'] as const

const pageTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY

/** Scroll-driven iPod / camera / lighting timeline. Rebuilt when the layout or window size changes. */
export function useSceneScrollTimeline(layout: Layout, reduced: boolean) {
  useLayoutEffect(() => {
    let tl: gsap.core.Timeline | null = null
    const build = () => {
      tl?.scrollTrigger?.kill()
      tl?.kill()
      const poses = POSES[layout]
      const sections = SECTION_IDS.map((id) => document.getElementById(id)!)
      const vh = window.innerHeight
      const total = Math.max(1, document.documentElement.scrollHeight - vh)
      tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: { start: 0, end: total, scrub: reduced ? true : 0.8 },
      })
      tl.set(target, { ...poses[0] }, 0)
      for (let i = 1; i < sections.length; i++) {
        const end = Math.min(total, pageTop(sections[i]))
        const start = Math.max(0, end - vh * 0.92)
        tl.fromTo(target, { ...poses[i - 1] }, { ...poses[i], duration: Math.max(1, end - start), immediateRender: false }, start)
      }
      if (tl.duration() < total) tl.to({}, { duration: total - tl.duration() })
      // apply the pose for the current scroll position now (a paused timeline renders nothing until it moves)
      const p = tl.scrollTrigger ? tl.scrollTrigger.progress : 0
      tl.progress(1, true).progress(p, true)
    }
    build()
    let timer = 0
    const onResize = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(build, 180)
    }
    window.addEventListener('resize', onResize)
    // fonts change text heights, and so section positions
    document.fonts?.ready.then(build)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(timer)
      tl?.scrollTrigger?.kill()
      tl?.kill()
    }
  }, [layout, reduced])
}

/** Fades section text in, one element after another, when a section scrolls into view (and out again in reverse). */
export function useRevealAnimations(reduced: boolean) {
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal]')
        gsap.fromTo(
          items,
          { opacity: 0, y: 36, filter: 'blur(6px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.12,
            scrollTrigger: { trigger: group, start: 'top 92%', toggleActions: 'play none none reverse' },
          },
        )
      })
      // gentle parallax on section text
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    return () => ctx.revert()
  }, [reduced])
}

/** Page-load sequence: navigation, heading, description, button, then the iPod turns into place. */
export function useHeroIntro(reduced: boolean, sceneReady: boolean) {
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.nav', { opacity: 0, y: -20, duration: 0.8 })
        .from('.hero [data-intro="label"]', { opacity: 0, y: 14, duration: 0.7 }, '-=0.4')
        .from('.hero [data-intro="title"] > *', { opacity: 0, y: 60, duration: 1.1, stagger: 0.14 }, '-=0.45')
        .from('.hero [data-intro="desc"]', { opacity: 0, y: 24, duration: 0.8 }, '-=0.7')
        .from('.hero [data-intro="cta"]', { opacity: 0, y: 24, duration: 0.8 }, '-=0.6')
        .from('.scroll-hint', { opacity: 0, duration: 0.8 }, '-=0.3')
    })
    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    if (!sceneReady) return
    if (reduced) {
      motion.intro = 1
      return
    }
    const tw = gsap.fromTo(motion, { intro: 0 }, { intro: 1, duration: 2.6, ease: 'power3.out', delay: 0.15 })
    return () => {
      tw.kill()
    }
  }, [sceneReady, reduced])
}
