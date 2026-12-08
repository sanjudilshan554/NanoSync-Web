// Glowing purple orbit around the iPod. Brightness varies along the ring (vertex colours) and the ring turns
// slowly, so a light "comet" travels around it. Three additive layers fake a bloom without post-processing.
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { live, motion } from './store'

const LAYERS = [
  { tube: 0.006, opacity: 1 },
  { tube: 0.022, opacity: 0.28 },
  { tube: 0.07, opacity: 0.08 },
]

export function OrbitalRing({ radius = 1.85 }: { radius?: number }) {
  const group = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)

  const layers = useMemo(
    () =>
      LAYERS.map(({ tube, opacity }) => {
        const geo = new THREE.TorusGeometry(radius, tube, 12, 320)
        const pos = geo.attributes.position
        const colors = new Float32Array(pos.count * 3)
        const c = new THREE.Color()
        for (let i = 0; i < pos.count; i++) {
          const a = Math.atan2(pos.getY(i), pos.getX(i))
          const k = 0.18 + 0.82 * Math.pow(0.5 + 0.5 * Math.cos(a), 4) + 0.35 * Math.pow(0.5 + 0.5 * Math.cos(a + 2.6), 8)
          c.setRGB(0.62 * k, 0.42 * k, 1.0 * k)
          colors.set([c.r, c.g, c.b], i * 3)
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
        const mat = new THREE.MeshBasicMaterial({
          vertexColors: true, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
        })
        return { geo, mat, opacity }
      }),
    [radius],
  )

  useEffect(() => () => layers.forEach((l) => (l.geo.dispose(), l.mat.dispose())), [layers])

  useFrame((_, dt) => {
    if (!group.current || !spin.current) return
    group.current.position.set(live.ix, live.iy, live.iz)
    const s = live.is * (0.92 + 0.08 * motion.intro) * (1 + 0.025 * motion.beat)
    group.current.scale.setScalar(s)
    if (!motion.reduced) spin.current.rotation.z -= dt * 0.35
    const vis = live.ring * motion.intro
    group.current.visible = vis > 0.01
    const pulse = 1 + 0.9 * motion.beat
    layers.forEach((l) => (l.mat.opacity = Math.min(1, l.opacity * vis * pulse)))
  })

  return (
    <group ref={group}>
      <group rotation={[1.22, 0.18, -0.32]}>
        <group ref={spin}>
          {layers.map((l, i) => (
            <mesh key={i} geometry={l.geo} material={l.mat} renderOrder={2} />
          ))}
        </group>
      </group>
    </group>
  )
}
