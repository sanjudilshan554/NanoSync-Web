// The round stage the iPod stands on in the gallery section: a glossy black disc with an illuminated rim.
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { live } from './store'

export function Platform({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null)
  const res = useMemo(() => {
    const disc = new THREE.CylinderGeometry(1.35, 1.42, 0.16, 96)
    const top = new THREE.CircleGeometry(1.25, 96)
    top.rotateX(-Math.PI / 2)
    const rim = new THREE.TorusGeometry(1.36, 0.012, 8, 160)
    rim.rotateX(Math.PI / 2)
    const inner = new THREE.TorusGeometry(0.95, 0.004, 6, 160)
    inner.rotateX(Math.PI / 2)
    const discMat = new THREE.MeshPhysicalMaterial({ color: '#0a0a0d', metalness: 0.7, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 })
    const topMat = new THREE.MeshPhysicalMaterial({ color: '#08080b', metalness: 0.3, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, transparent: true })
    const rimMat = new THREE.MeshBasicMaterial({ color: '#a78bfa', transparent: true, toneMapped: false })
    const innerMat = new THREE.MeshBasicMaterial({ color: '#c4b5fd', transparent: true, opacity: 0.4, toneMapped: false })
    return { disc, top, rim, inner, discMat, topMat, rimMat, innerMat }
  }, [])
  useEffect(() => () => Object.values(res).forEach((v) => v.dispose()), [res])

  useFrame(() => {
    const g = group.current
    if (!g) return
    const p = THREE.MathUtils.smoothstep(live.platform, 0, 1)
    g.visible = p > 0.01
    g.scale.set(0.6 + 0.4 * p, p, 0.6 + 0.4 * p)
    g.position.y = position[1] - (1 - p) * 0.5
    res.rimMat.opacity = p
    res.innerMat.opacity = 0.4 * p
    res.discMat.opacity = p
  })

  return (
    <group ref={group} position={position}>
      <mesh geometry={res.disc} material={res.discMat} />
      <mesh geometry={res.top} material={res.topMat} position={[0, 0.081, 0]} />
      <mesh geometry={res.rim} material={res.rimMat} position={[0, 0.08, 0]} />
      <mesh geometry={res.inner} material={res.innerMat} position={[0, 0.082, 0]} />
    </group>
  )
}
