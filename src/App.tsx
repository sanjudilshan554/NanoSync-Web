import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { useHeroIntro, useRevealAnimations, useSceneScrollTimeline } from './animation/ScrollAnimationController'
import { DesignSection } from './components/DesignSection'
import { DownloadSection } from './components/DownloadSection'
import { HeroSection } from './components/HeroSection'
import { MusicGallerySection } from './components/MusicGallerySection'
import { Navbar } from './components/Navbar'
import { AppShowcase } from './components/AppShowcase'
import { WhySection } from './components/WhySection'
import { layoutFor, motion, type Layout } from './three/store'

// the 3D scene (three.js) is a separate chunk, loaded after the page text is on screen
const Ipod3DScene = lazy(() => import('./three/Ipod3DScene'))

function useLayout(): Layout {
  const [layout, setLayout] = useState<Layout>(() => layoutFor(window.innerWidth, window.innerHeight))
  useEffect(() => {
    const onResize = () => setLayout(layoutFor(window.innerWidth, window.innerHeight))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return layout
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  motion.reduced = reduced
  return reduced
}

export default function App() {
  const layout = useLayout()
  const reduced = useReducedMotion()
  const [sceneReady, setSceneReady] = useState(false)
  const [turn, setTurn] = useState(0)

  useSceneScrollTimeline(layout, reduced)
  useRevealAnimations(reduced)
  useHeroIntro(reduced, sceneReady)

  // pointer position for the subtle follow effects (does not touch the scroll animation)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      motion.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      motion.mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const onReady = useCallback(() => setSceneReady(true), [])

  return (
    <>
      <div className={`stage${sceneReady ? ' stage--ready' : ''}`} aria-hidden>
        <Suspense fallback={null}>
          <Ipod3DScene layout={layout} album={turn} turn={turn} onReady={onReady} />
        </Suspense>
      </div>
      <div className="stage-vignette" aria-hidden />
      <Navbar />
      <main>
        <HeroSection />
        <DesignSection />
        <WhySection />
        <MusicGallerySection featured={turn} onNext={() => setTurn((t) => t + 1)} />
        <AppShowcase reduced={reduced} />
        <DownloadSection />
      </main>
    </>
  )
}
