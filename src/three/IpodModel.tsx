// Procedural iPod modelled on the iPod nano (3rd generation): a flat anodised-aluminium front plate on a
// mirror-polished chrome shell whose sides curve round to the back; wide screen on top, click wheel below,
// and on the bottom edge the hold switch (left), dock connector (centre) and headphone jack (right).
// No model file needed.
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ALBUMS, drawScreen, screenCanvas, sheenTexture, toTexture, wheelTexture } from './textures'

/** Outer size: width, height, depth (nano 3G proportions, 52 x 70 x 6.5 mm). */
export const IPOD = { W: 1.56, H: 2.08, D: 0.2 }
const { W, H, D } = IPOD

// chrome shell: the rounded rectangle is extruded with a deep bevel, which makes the pillow-shaped side profile
const EDGE = { size: 0.07, thickness: 0.088, corner: 0.17 }
// aluminium front plate, sitting on the flat front of the shell
const PLATE = { inset: 0.012, depth: 0.006, corner: 0.15 }
const PLATE_W = W - 2 * EDGE.size - PLATE.inset * 2
const PLATE_H = H - 2 * EDGE.size - PLATE.inset * 2
const FRONT = D / 2 + PLATE.depth // the front surface everything else sits on

const SCREEN = { w: 1.27, h: 0.95, top: 0.12 }
const SCREEN_Y = H / 2 - EDGE.size - SCREEN.top - SCREEN.h / 2
const WHEEL = { r: 0.43, y: -0.53 }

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

export function IpodModel({ album = 0, selected = 0 }: { album?: number; selected?: number }) {
  const res = useMemo(() => {
    // chrome shell with curved sides
    const shell = new THREE.ExtrudeGeometry(roundedRect(W - 2 * EDGE.size, H - 2 * EDGE.size, EDGE.corner), {
      depth: D - 2 * EDGE.thickness,
      bevelEnabled: true,
      bevelThickness: EDGE.thickness,
      bevelSize: EDGE.size,
      bevelSegments: 14,
      curveSegments: 40,
    })
    shell.center()
    // aluminium front plate with a tiny bevel that catches the light along its edge
    const plate = new THREE.ExtrudeGeometry(roundedRect(PLATE_W - 0.008, PLATE_H - 0.008, PLATE.corner), {
      depth: PLATE.depth,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.004,
      bevelSegments: 3,
      curveSegments: 32,
    })
    const bezel = new THREE.ShapeGeometry(roundedRect(SCREEN.w, SCREEN.h, 0.035), 10)
    const display = new THREE.PlaneGeometry(SCREEN.w - 0.06, SCREEN.h - 0.06)
    const wheel = new THREE.CylinderGeometry(WHEEL.r, WHEEL.r, 0.01, 96)
    wheel.rotateX(Math.PI / 2)
    const button = new THREE.CylinderGeometry(0.16, 0.16, 0.014, 64)
    button.rotateX(Math.PI / 2)
    const groove = new THREE.TorusGeometry(0.163, 0.005, 8, 64)
    const labels = new THREE.PlaneGeometry(WHEEL.r * 2, WHEEL.r * 2)

    const aluminium = new THREE.MeshPhysicalMaterial({
      color: '#d4d7dd', metalness: 0.9, roughness: 0.34, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 1.1,
    })
    const chrome = new THREE.MeshPhysicalMaterial({ color: '#eef0f4', metalness: 1, roughness: 0.13, clearcoat: 0.8, clearcoatRoughness: 0.08, envMapIntensity: 2.2 })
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
    const port = new THREE.MeshStandardMaterial({ color: '#0a0a0c', roughness: 0.55, metalness: 0.4 })
    const pins = new THREE.MeshStandardMaterial({ color: '#8f8f96', roughness: 0.3, metalness: 1 })
    const hold = new THREE.MeshStandardMaterial({ color: '#b9bcc3', roughness: 0.25, metalness: 1 })
    return { shell, plate, bezel, display, wheel, button, groove, labels, aluminium, chrome, black, screenCv, screenTex, screen, sheen, wheelMat, centre, labelMat, port, pins, hold }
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

  const bottom = -H / 2
  return (
    <group>
      {/* polished chrome shell: sides curve round into the mirror back */}
      <mesh geometry={res.shell} material={res.chrome} />
      {/* flat aluminium front */}
      <mesh geometry={res.plate} material={res.aluminium} position={[0, 0, D / 2 - 0.003]} />

      {/* display: black glass surround, lit screen, glass reflection */}
      <mesh geometry={res.bezel} material={res.black} position={[0, SCREEN_Y, FRONT + 0.001]} />
      <mesh geometry={res.display} material={res.screen} position={[0, SCREEN_Y, FRONT + 0.002]} />
      <mesh geometry={res.bezel} material={res.sheen} position={[0, SCREEN_Y, FRONT + 0.003]} />

      {/* click wheel */}
      <mesh geometry={res.wheel} material={res.wheelMat} position={[0, WHEEL.y, FRONT + 0.004]} />
      <mesh geometry={res.labels} material={res.labelMat} position={[0, WHEEL.y, FRONT + 0.0095]} />
      <mesh geometry={res.groove} material={res.port} position={[0, WHEEL.y, FRONT + 0.009]} />
      <mesh geometry={res.button} material={res.centre} position={[0, WHEEL.y, FRONT + 0.007]} />

      {/* bottom edge: hold switch (left), dock connector (centre), headphone jack (right) */}
      <group position={[0, bottom, 0]}>
        <mesh material={res.port} position={[-0.5, -0.002, 0]}>
          <boxGeometry args={[0.2, 0.02, 0.07]} />
        </mesh>
        <mesh material={res.hold} position={[-0.54, -0.007, 0]}>
          <boxGeometry args={[0.08, 0.02, 0.045]} />
        </mesh>
        <mesh material={res.port} position={[0, -0.002, 0]}>
          <boxGeometry args={[0.6, 0.02, 0.075]} />
        </mesh>
        <mesh material={res.pins} position={[0, -0.008, 0]}>
          <boxGeometry args={[0.52, 0.012, 0.018]} />
        </mesh>
        <mesh material={res.port} position={[0.52, -0.002, 0]}>
          <cylinderGeometry args={[0.042, 0.042, 0.02, 32]} />
        </mesh>
      </group>
    </group>
  )
}
