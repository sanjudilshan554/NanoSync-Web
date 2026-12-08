// Album covers as thin glowing screens on a carousel around the iPod (gallery section).
// They fly in with the scroll, tilt towards the pointer, and "View Gallery" turns the carousel one step.
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { live, motion } from './store'
import { ALBUMS, albumCanvas, toTexture } from './textures'

const PANEL = { w: 1.0, h: 1.0 }

export function AlbumPanels({ position, count, turn }: { position: [number, number, number]; count: number; turn: number }) {
  const carousel = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const panels = useRef<(THREE.Group | null)[]>([])
  const angle = useRef(0)

  // half a step offset: at rest no panel stands directly between the camera and the iPod
  const radius = count > 5 ? 3.2 : 2.5
  const step = (Math.PI * 2) / count

  const res = useMemo(() => {
    const front = new THREE.PlaneGeometry(PANEL.w, PANEL.h)
    const frame = new THREE.PlaneGeometry(PANEL.w + 0.05, PANEL.h + 0.05)
    const back = new THREE.MeshStandardMaterial({ color: '#0b0b0e', metalness: 0.8, roughness: 0.3, side: THREE.BackSide, transparent: true })
    const frameMat = new THREE.MeshBasicMaterial({ color: '#8b5cf6', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    const mats = ALBUMS.slice(0, count).map((a) => {
      const t = toTexture(albumCanvas(a, 512))
      return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.1, transparent: true })
    })
    return { front, frame, back, frameMat, mats }
  }, [count])

  useEffect(
    () => () => {
      res.front.dispose(); res.frame.dispose(); res.back.dispose(); res.frameMat.dispose()
      res.mats.forEach((m) => (m.map?.dispose(), m.dispose()))
    },
    [res],
  )

  useFrame((state, dt) => {
    if (!carousel.current || !tilt.current) return
    const p = live.albums
    carousel.current.visible = p > 0.01
    if (!carousel.current.visible) return
    // turn the carousel; panel `turn` comes to the right-front of the iPod
    const goal = -turn * step
    angle.current = THREE.MathUtils.damp(angle.current, goal, motion.reduced ? 20 : 3, dt)
    carousel.current.rotation.y = angle.current + (1 - p) * 0.9
    tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, motion.reduced ? 0 : motion.mouseY * 0.08, 3, dt)
    tilt.current.rotation.z = THREE.MathUtils.damp(tilt.current.rotation.z, motion.reduced ? 0 : -motion.mouseX * 0.05, 3, dt)
    const t = state.clock.elapsedTime
    panels.current.forEach((g, i) => {
      if (!g) return
      // staggered fly-in
      const k = THREE.MathUtils.clamp(p * 1.6 - i * 0.075, 0, 1)
      const e = 1 - Math.pow(1 - k, 3)
      const a = (i + 0.5) * step
      const r = radius + (1 - e) * 2.2
      g.position.set(Math.sin(a) * r, 1.05 + (1 - e) * -0.6 + (motion.reduced ? 0 : Math.sin(t * 0.7 + i) * 0.04), Math.cos(a) * r)
      g.rotation.set(0, a + (motion.reduced ? 0 : motion.mouseX * 0.12), (motion.reduced ? 0 : Math.sin(t * 0.5 + i * 1.3) * 0.03))
      g.scale.setScalar(0.7 + 0.3 * e)
      res.mats[i].opacity = e
    })
    res.back.opacity = p
    res.frameMat.opacity = 0.35 * p
  })

  return (
    <group position={position}>
      <group ref={tilt}>
        <group ref={carousel}>
          {res.mats.map((m, i) => (
            <group key={i} ref={(el) => { panels.current[i] = el }}>
              <mesh geometry={res.frame} material={res.frameMat} position={[0, 0, -0.004]} />
              <mesh geometry={res.front} material={m} />
              <mesh geometry={res.front} material={res.back} />
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}
