// Procedural iPod: anodised aluminium body with rounded edges, chrome back, glass display, click wheel,
// centre button, wheel labels, hold switch, dock connector and headphone jack. No model file needed.
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ALBUMS, drawScreen, screenCanvas, sheenTexture, toTexture, wheelTexture } from './textures'

export const IPOD = { W: 1.4, H: 2.1, D: 0.22 }
const { W, H, D } = IPOD
const FRONT = D / 2

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

const SCREEN = { w: 1.14, h: 0.88, y: H / 2 - 0.13 - 0.44 }
const WHEEL = { r: 0.47, y: -0.5 }

export function IpodModel({ album = 0, selected = 0 }: { album?: number; selected?: number }) {
  const res = useMemo(() => {
    const bevel = 0.07
    const body = new THREE.ExtrudeGeometry(roundedRect(W - 0.1, H - 0.1, 0.2), {
      depth: D - bevel * 2,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: 0.05,
      bevelSegments: 10,
      curveSegments: 40,
    })
    body.center()
    const back = new THREE.ShapeGeometry(roundedRect(W - 0.16, H - 0.16, 0.17), 32)
    const bezel = new THREE.ShapeGeometry(roundedRect(SCREEN.w, SCREEN.h, 0.05), 12)
    const display = new THREE.PlaneGeometry(SCREEN.w - 0.07, SCREEN.h - 0.07)
    const wheel = new THREE.CylinderGeometry(WHEEL.r, WHEEL.r, 0.016, 96)
    wheel.rotateX(Math.PI / 2)
    const button = new THREE.CylinderGeometry(0.165, 0.165, 0.022, 64)
    button.rotateX(Math.PI / 2)
    const groove = new THREE.TorusGeometry(0.168, 0.006, 8, 64)
    const labels = new THREE.PlaneGeometry(WHEEL.r * 2, WHEEL.r * 2)

    const aluminium = new THREE.MeshPhysicalMaterial({
      color: '#d3d6dc', metalness: 0.92, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 1.15,
    })
    const chrome = new THREE.MeshStandardMaterial({ color: '#eceef2', metalness: 1, roughness: 0.06, envMapIntensity: 1.4 })
    const black = new THREE.MeshPhysicalMaterial({ color: '#050506', roughness: 0.08, metalness: 0.2, clearcoat: 1 })
    const screenCv = screenCanvas()
    drawScreen(screenCv, ALBUMS[0], 0)
    const screenTex = toTexture(screenCv)
    const screen = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false })
    const sheen = new THREE.MeshBasicMaterial({
      map: sheenTexture(), transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false,
    })
    const wheelMat = new THREE.MeshPhysicalMaterial({ color: '#f3f3f1', roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 })
    const centre = new THREE.MeshPhysicalMaterial({ color: '#c4c7ce', metalness: 0.55, roughness: 0.34, clearcoat: 0.4 })
    const labelMat = new THREE.MeshBasicMaterial({ map: wheelTexture(), transparent: true, depthWrite: false, toneMapped: false })
    const port = new THREE.MeshStandardMaterial({ color: '#0c0c0e', roughness: 0.6, metalness: 0.4 })
    const hold = new THREE.MeshStandardMaterial({ color: '#2a2b30', roughness: 0.4, metalness: 0.6 })
    return { body, back, bezel, display, wheel, button, groove, labels, aluminium, chrome, black, screenCv, screenTex, screen, sheen, wheelMat, centre, labelMat, port, hold }
  }, [])

  // redraw the screen when the gallery shows another album
  useEffect(() => {
    drawScreen(res.screenCv, ALBUMS[album % ALBUMS.length], selected)
    res.screenTex.needsUpdate = true
  }, [album, selected, res])

  useEffect(
    () => () => {
      Object.values(res).forEach((v) => {
        if (v && typeof (v as { dispose?: unknown }).dispose === 'function') (v as { dispose: () => void }).dispose()
        const m = v as THREE.MeshBasicMaterial
        if (m && m.map) m.map.dispose()
      })
    },
    [res],
  )

  return (
    <group>
      <mesh geometry={res.body} material={res.aluminium} castShadow />
      {/* mirror-polished back */}
      <mesh geometry={res.back} material={res.chrome} position={[0, 0, -FRONT - 0.001]} rotation={[0, Math.PI, 0]} />

      {/* display: black glass bezel, lit screen, glass reflection */}
      <mesh geometry={res.bezel} material={res.black} position={[0, SCREEN.y, FRONT + 0.001]} />
      <mesh geometry={res.display} material={res.screen} position={[0, SCREEN.y, FRONT + 0.003]} />
      <mesh geometry={res.bezel} material={res.sheen} position={[0, SCREEN.y, FRONT + 0.005]} />

      {/* click wheel */}
      <mesh geometry={res.wheel} material={res.wheelMat} position={[0, WHEEL.y, FRONT + 0.006]} />
      <mesh geometry={res.labels} material={res.labelMat} position={[0, WHEEL.y, FRONT + 0.0145]} />
      <mesh geometry={res.groove} material={res.port} position={[0, WHEEL.y, FRONT + 0.014]} />
      <mesh geometry={res.button} material={res.centre} position={[0, WHEEL.y, FRONT + 0.01]} />

      {/* hold switch on top, dock connector and headphone jack at the bottom */}
      <mesh material={res.hold} position={[-0.42, H / 2 + 0.006, 0]}>
        <boxGeometry args={[0.2, 0.02, 0.07]} />
      </mesh>
      <mesh material={res.port} position={[0, -H / 2 - 0.002, 0]}>
        <boxGeometry args={[0.52, 0.02, 0.06]} />
      </mesh>
      <mesh material={res.port} position={[0.5, -H / 2 - 0.002, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.02, 24]} />
      </mesh>
    </group>
  )
}
