// The fixed full-screen 3D stage behind the page. Scroll (GSAP) writes `target`; every frame this scene
// eases `live` towards it and adds the intro, idle float and pointer follow on top.
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { AlbumPanels } from './AlbumPanels'
import { IPOD, IpodModel } from './IpodModel'
import { OrbitalRing } from './OrbitalRing'
import { Platform } from './Platform'
import { FLOOR_Y, live, motion, POSE_KEYS, POSES, target, type Layout } from './store'
import { glowTexture } from './textures'

type Props = { layout: Layout; album: number; turn: number; onReady?: () => void }

/** Eases the scene towards the scroll pose and moves the camera. */
function Rig() {
  const camera = useThree((s) => s.camera)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    const lambda = motion.reduced ? 30 : 5
    for (const k of POSE_KEYS) live[k] = THREE.MathUtils.damp(live[k], target[k], lambda, d)
    const intro = motion.intro
    camera.position.set(live.cx + (1 - intro) * 0.6, live.cy + (1 - intro) * 0.5, live.cz + (1 - intro) * 2.2)
    camera.lookAt(live.tx, live.ty, live.tz)
  })
  return null
}

function Ipod({ album, selected }: { album: number; selected: number }) {
  const group = useRef<THREE.Group>(null)
  const follow = useRef({ x: 0, y: 0 })
  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const idle = motion.reduced ? 0 : 1
    const f = follow.current
    f.x = THREE.MathUtils.damp(f.x, motion.mouseX * idle, 2.5, dt)
    f.y = THREE.MathUtils.damp(f.y, motion.mouseY * idle, 2.5, dt)
    const intro = motion.intro
    g.position.set(
      live.ix,
      live.iy + Math.sin(t * 0.9) * 0.06 * idle - (1 - intro) * 0.9,
      live.iz,
    )
    g.rotation.set(
      live.irx - f.y * 0.12 + Math.sin(t * 0.7) * 0.02 * idle,
      live.iry + f.x * 0.22 - (1 - intro) * 2.6,
      live.irz + Math.sin(t * 0.55) * 0.025 * idle,
    )
    g.scale.setScalar(live.is * (0.85 + 0.15 * intro))
  })
  return (
    <group ref={group}>
      <IpodModel album={album} selected={selected} />
    </group>
  )
}

function Lights() {
  const key = useRef<THREE.DirectionalLight>(null)
  const rim = useRef<THREE.SpotLight>(null)
  const rim2 = useRef<THREE.PointLight>(null)
  useFrame(() => {
    if (key.current) key.current.intensity = 2.2 * live.key
    if (rim.current) {
      rim.current.intensity = 60 * live.rim * motion.intro
      rim.current.position.set(live.ix + 2.6, live.iy + 2.2, live.iz - 2.6)
      rim.current.target.position.set(live.ix, live.iy, live.iz)
      rim.current.target.updateMatrixWorld()
    }
    if (rim2.current) {
      rim2.current.intensity = 14 * live.rim * motion.intro
      rim2.current.position.set(live.ix - 2.4, live.iy - 0.4, live.iz - 1.6)
    }
  })
  return (
    <>
      <ambientLight intensity={0.12} />
      {/* soft white key light, front left */}
      <directionalLight ref={key} position={[-3.5, 4, 5]} intensity={2.2} color="#ffffff" />
      {/* subtle cool fill */}
      <directionalLight position={[4, -1, 3]} intensity={0.35} color="#b7c6ff" />
      {/* purple rim lights behind the device */}
      <spotLight ref={rim} angle={0.45} penumbra={1} distance={12} decay={1.6} color="#8b5cf6" />
      <pointLight ref={rim2} distance={8} decay={1.8} color="#7c3aed" />
    </>
  )
}

/** Studio reflections built from light panels, so no HDR file is downloaded. */
function Studio({ resolution }: { resolution: number }) {
  return (
    <Environment resolution={resolution} frames={1}>
      <color attach="background" args={['#050506']} />
      <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[-5, 1, 3]} rotation-y={Math.PI / 2.2} scale={[2, 6, 1]} />
      <Lightformer form="rect" intensity={0.8} color="#dfe6ff" position={[5, 0.5, 2]} rotation-y={-Math.PI / 2.2} scale={[1.2, 6, 1]} />
      <Lightformer form="rect" intensity={2.5} color="#8b5cf6" position={[3, 1, -5]} rotation-y={Math.PI} scale={[6, 1.2, 1]} />
      <Lightformer form="ring" intensity={1.2} color="#a78bfa" position={[-2, -1, -4]} scale={2} />
      {/* panels below and at the sides: the curved chrome edges pick them up as bright highlights */}
      <Lightformer form="rect" intensity={0.9} color="#ffffff" position={[0, -6, 1.5]} target={[0, 0, 0]} scale={[12, 3, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[6, 0.5, -0.5]} target={[0, 0, 0]} scale={[1.6, 9, 1]} />
      <Lightformer form="rect" intensity={1.3} color="#eef1ff" position={[-6, 0.5, -0.5]} target={[0, 0, 0]} scale={[1.6, 9, 1]} />
      {/* large soft panel behind the viewer: flat metal facing the camera reflects it, so the front reads as silver */}
      <Lightformer form="rect" intensity={0.9} color="#e9ecf5" position={[0, 0.5, 9]} target={[0, 0, 0]} scale={[12, 5, 1]} />
    </Environment>
  )
}

function Floor({ reflections }: { reflections: boolean }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR_Y, 0]}>
      <planeGeometry args={[40, 40]} />
      {reflections ? (
        <MeshReflectorMaterial
          blur={[400, 120]}
          resolution={512}
          mixBlur={1}
          mixStrength={2.2}
          roughness={0.9}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#060608"
          metalness={0.6}
          mirror={0.6}
        />
      ) : (
        <meshStandardMaterial color="#060608" roughness={0.6} metalness={0.4} />
      )}
    </mesh>
  )
}

/** Soft purple light pool on the floor under the iPod. */
function FloorGlow() {
  const mesh = useRef<THREE.Mesh>(null)
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#7c3aed', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    [],
  )
  useEffect(() => () => (mat.map?.dispose(), mat.dispose()), [mat])
  useFrame(() => {
    if (!mesh.current) return
    mesh.current.position.set(live.ix, FLOOR_Y + 0.004, live.iz)
    mat.opacity = 0.55 * live.glow * motion.intro * (1 + 0.6 * motion.beat)
  })
  return (
    <mesh ref={mesh} rotation-x={-Math.PI / 2} scale={[5.5, 3.2, 1]} material={mat}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  )
}

export default function Ipod3DScene({ layout, album, turn, onReady }: Props) {
  const mobile = layout === 'mobile'
  const [frameloop, setFrameloop] = useState<'always' | 'never'>('always')

  // stop rendering while the tab is hidden
  useEffect(() => {
    const onVis = () => setFrameloop(document.hidden ? 'never' : 'always')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const gallery = POSES[layout].gallery
  const platformY = gallery.iy - (IPOD.H / 2) * gallery.is - 0.14
  const anchor: [number, number, number] = [gallery.ix, platformY, 0]

  return (
    <Canvas
      className="stage-canvas"
      frameloop={frameloop}
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: mobile ? 38 : 32, near: 0.1, far: 60, position: [0, 0.3, 9] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        onReady?.()
      }}
    >
      <fog attach="fog" args={['#060608', 9, 22]} />
      <Rig />
      <Lights />
      <Studio resolution={mobile ? 128 : 256} />
      <Ipod album={album} selected={turn > 0 ? 7 : 0} />
      <OrbitalRing />
      <Platform position={anchor} />
      <AlbumPanels position={anchor} count={mobile ? 5 : 6} turn={turn} />
      <Floor reflections={!mobile} />
      <FloorGlow />
      {!mobile && <ContactShadows position={[0, FLOOR_Y + 0.01, 0]} opacity={0.55} scale={12} blur={2.6} far={3} resolution={512} color="#000000" />}
    </Canvas>
  )
}
