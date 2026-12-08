// Shared state between the scroll animations (GSAP, outside React) and the 3D scene (read every frame).
// Plain mutable objects: nothing here triggers React renders.

export const POSE_KEYS = [
  'ix', 'iy', 'iz', 'irx', 'iry', 'irz', 'is', // iPod position, rotation, scale
  'cx', 'cy', 'cz', 'tx', 'ty', 'tz', // camera position and look-at target
  'ring', 'platform', 'albums', // orbital ring, gallery platform, album panels (0..1)
  'key', 'rim', 'glow', // key light, purple rim light, purple floor glow
] as const

export type PoseKey = (typeof POSE_KEYS)[number]
export type Pose = Record<PoseKey, number>
export type Layout = 'desktop' | 'tablet' | 'mobile'

/** Page sections, top to bottom. Each one has a pose of the iPod, camera and lights. */
export const SECTION_IDS = ['home', 'features', 'why', 'gallery', 'app', 'download'] as const
export type SectionId = (typeof SECTION_IDS)[number]

const pose = (p: Pose): Pose => p

export const POSES: Record<Layout, Record<SectionId, Pose>> = {
  desktop: {
    home: pose({ ix: 1.6, iy: 0.12, iz: 0, irx: -0.1, iry: -0.42, irz: -0.16, is: 1, cx: 0, cy: 0.3, cz: 7.2, tx: 0.3, ty: 0.05, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1, glow: 1 }),
    features: pose({ ix: -1.45, iy: -0.42, iz: 0.3, irx: 0.34, iry: 0.5, irz: -0.6, is: 1.08, cx: -0.45, cy: 0.25, cz: 4.9, tx: -0.45, ty: -0.3, tz: 0, ring: 0.12, platform: 0, albums: 0, key: 1.35, rim: 1.7, glow: 0.35 }),
    // text and cards on the left, the iPod turned to show its chrome edge on the right
    why: pose({ ix: 2.45, iy: 0.05, iz: -0.2, irx: 0.06, iry: -0.95, irz: 0.1, is: 1, cx: 0, cy: 0.2, cz: 7.4, tx: 0.45, ty: 0, tz: 0, ring: 0.55, platform: 0, albums: 0, key: 1.15, rim: 1.8, glow: 0.8 }),
    gallery: pose({ ix: 1.6, iy: 0.08, iz: 0, irx: -0.02, iry: -0.1, irz: 0, is: 0.92, cx: 0, cy: 0.75, cz: 8.6, tx: 0.7, ty: -0.1, tz: 0, ring: 0, platform: 1, albums: 1, key: 1, rim: 0.9, glow: 0.7 }),
    // the app window covers the right; the iPod stands left of it, below the text
    app: pose({ ix: -2.6, iy: -1.0, iz: 0.2, irx: -0.12, iry: 0.55, irz: 0.06, is: 0.52, cx: 0, cy: 0.2, cz: 7.6, tx: 0, ty: 0, tz: 0, ring: 0.35, platform: 0, albums: 0, key: 1.1, rim: 1.4, glow: 0.9 }),
    download: pose({ ix: 0, iy: 0.62, iz: 0, irx: -0.42, iry: -0.42, irz: 0.12, is: 0.82, cx: 0, cy: 0.1, cz: 7.8, tx: 0, ty: 0.3, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1.5, glow: 1.4 }),
  },
  tablet: {
    home: pose({ ix: 1.05, iy: 0.1, iz: 0, irx: -0.1, iry: -0.42, irz: -0.16, is: 0.9, cx: 0, cy: 0.3, cz: 8.4, tx: 0.15, ty: 0.05, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1, glow: 1 }),
    features: pose({ ix: -1.5, iy: -0.4, iz: 0.3, irx: 0.34, iry: 0.5, irz: -0.6, is: 0.88, cx: -0.4, cy: 0.25, cz: 6.3, tx: -0.4, ty: -0.3, tz: 0, ring: 0.12, platform: 0, albums: 0, key: 1.35, rim: 1.7, glow: 0.35 }),
    why: pose({ ix: 2.2, iy: 0.05, iz: -0.3, irx: 0.06, iry: -0.95, irz: 0.1, is: 0.85, cx: 0, cy: 0.2, cz: 8.6, tx: 0.3, ty: 0, tz: 0, ring: 0.55, platform: 0, albums: 0, key: 1.15, rim: 1.8, glow: 0.8 }),
    gallery: pose({ ix: 1.55, iy: 0.05, iz: 0, irx: -0.02, iry: -0.1, irz: 0, is: 0.82, cx: 0, cy: 0.75, cz: 10.6, tx: 0.55, ty: -0.1, tz: 0, ring: 0, platform: 1, albums: 1, key: 1, rim: 0.9, glow: 0.7 }),
    // the app window is full width; the iPod waits above it, small, behind the heading's right side
    app: pose({ ix: 1.75, iy: 1.05, iz: -0.6, irx: -0.1, iry: -0.6, irz: -0.08, is: 0.55, cx: 0, cy: 0.3, cz: 8.6, tx: 0, ty: 0.1, tz: 0, ring: 0.3, platform: 0, albums: 0, key: 1.1, rim: 1.4, glow: 0.6 }),
    download: pose({ ix: 0, iy: 0.6, iz: 0, irx: -0.08, iry: -0.42, irz: 0.12, is: 0.8, cx: 0, cy: 0.45, cz: 8.6, tx: 0, ty: 0.3, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1.5, glow: 1.4 }),
  },
  // portrait phones: the iPod sits in the upper half, text below it
  mobile: {
    home: pose({ ix: 0, iy: 1.5, iz: 0, irx: -0.08, iry: -0.38, irz: -0.12, is: 0.64, cx: 0, cy: 0.3, cz: 9.6, tx: 0, ty: 0.2, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1, glow: 1 }),
    features: pose({ ix: 0.1, iy: 1.05, iz: 0.4, irx: 0.34, iry: 0.5, irz: -0.55, is: 0.95, cx: 0, cy: 0.5, cz: 7.4, tx: 0, ty: 0.45, tz: 0, ring: 0.12, platform: 0, albums: 0, key: 1.35, rim: 1.7, glow: 0.35 }),
    why: pose({ ix: 0, iy: 1.5, iz: -0.4, irx: 0.06, iry: -0.95, irz: 0.1, is: 0.62, cx: 0, cy: 0.4, cz: 9.8, tx: 0, ty: 0.3, tz: 0, ring: 0.55, platform: 0, albums: 0, key: 1.15, rim: 1.8, glow: 0.8 }),
    gallery: pose({ ix: 0, iy: 1.15, iz: 0, irx: -0.02, iry: -0.1, irz: 0, is: 0.68, cx: 0, cy: 0.8, cz: 11.4, tx: 0, ty: 0.25, tz: 0, ring: 0, platform: 1, albums: 1, key: 1, rim: 0.9, glow: 0.7 }),
    app: pose({ ix: 0, iy: 1.5, iz: -0.4, irx: -0.12, iry: 0.5, irz: 0.06, is: 0.56, cx: 0, cy: 0.4, cz: 9.8, tx: 0, ty: 0.3, tz: 0, ring: 0.35, platform: 0, albums: 0, key: 1.1, rim: 1.4, glow: 0.9 }),
    download: pose({ ix: 0, iy: 1.1, iz: 0, irx: -0.08, iry: -0.42, irz: 0.12, is: 0.72, cx: 0, cy: 0.45, cz: 9.6, tx: 0, ty: 0.35, tz: 0, ring: 1, platform: 0, albums: 0, key: 1, rim: 1.5, glow: 1.4 }),
  },
}

/** Written by the scroll timeline. */
export const target: Pose = { ...POSES.desktop.home }
/** Smoothed copy that the scene renders. */
export const live: Pose = { ...POSES.desktop.home }

export const motion = {
  /** 0 → 1 when the page opens (the iPod turns into place and the camera moves in) */
  intro: 0,
  /** pointer position, -1..1 */
  mouseX: 0,
  mouseY: 0,
  reduced: false,
  /** 0..1, the level of the background music (0 when it is off); the orbit ring and floor glow pulse with it */
  beat: 0,
}

export const FLOOR_Y = -1.6

export function layoutFor(width: number, height: number): Layout {
  if (width < 700 || width / height < 0.8) return 'mobile'
  if (width < 1100) return 'tablet'
  return 'desktop'
}
