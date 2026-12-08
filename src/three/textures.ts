// Textures drawn with the 2D canvas, so the 3D scene needs no image downloads.
import * as THREE from 'three'
import { ALBUMS, UI_FONT, type Album } from './albums'

export { ALBUMS }

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return { c, g: c.getContext('2d')! }
}

export function toTexture(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** Cover with the title printed on it (the floating gallery screens). */
export function albumCanvas(a: Album, size = 512) {
  const { c, g } = makeCanvas(size, size)
  a.paint(g, size)
  const shade = g.createLinearGradient(0, size * 0.6, 0, size)
  shade.addColorStop(0, 'rgba(0,0,0,0)')
  shade.addColorStop(1, 'rgba(0,0,0,0.7)')
  g.fillStyle = shade
  g.fillRect(0, size * 0.6, size, size * 0.4)
  g.textAlign = 'left'
  g.fillStyle = 'rgba(255,255,255,0.72)'
  g.font = `600 ${size * 0.034}px ${UI_FONT}`
  g.fillText(a.artist.toUpperCase().split('').join(' '), size * 0.07, size * 0.86)
  g.fillStyle = '#ffffff'
  g.font = `700 ${size * 0.06}px ${UI_FONT}`
  g.fillText(a.title, size * 0.07, size * 0.93)
  return c
}

// ------------------------------------------------------------------ iPod screen
const MENU = ['Music', 'Videos', 'Photos', 'Podcasts', 'Extras', 'Settings', 'Shuffle Songs', 'Now Playing']

/** Draws the iPod's menu screen with album art on the right. `selected` is the highlighted menu row. */
export function drawScreen(c: HTMLCanvasElement, album: Album, selected: number) {
  const g = c.getContext('2d')!
  const W = c.width, H = c.height
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, W, H)
  // title bar
  const bar = H * 0.11
  const tb = g.createLinearGradient(0, 0, 0, bar)
  tb.addColorStop(0, '#fbfbfd')
  tb.addColorStop(1, '#d6d8de')
  g.fillStyle = tb
  g.fillRect(0, 0, W, bar)
  g.fillStyle = '#9aa0aa'
  g.fillRect(0, bar - 2, W, 2)
  g.fillStyle = '#111'
  g.font = `700 ${bar * 0.56}px ${UI_FONT}`
  g.textBaseline = 'middle'
  g.textAlign = 'left'
  g.fillText('iPod', W * 0.03, bar / 2)
  // play symbol + battery
  g.fillStyle = '#1e7cf2'
  g.beginPath()
  g.moveTo(W * 0.81, bar * 0.3)
  g.lineTo(W * 0.84, bar * 0.5)
  g.lineTo(W * 0.81, bar * 0.7)
  g.fill()
  g.strokeStyle = '#444'
  g.lineWidth = 3
  g.strokeRect(W * 0.87, bar * 0.28, W * 0.09, bar * 0.44)
  g.fillStyle = '#3cc24a'
  g.fillRect(W * 0.875, bar * 0.33, W * 0.07, bar * 0.34)
  // menu list (left half)
  const listW = W * 0.5
  const row = (H - bar) / MENU.length
  MENU.forEach((m, i) => {
    const y = bar + i * row
    if (i === selected) {
      const hl = g.createLinearGradient(0, y, 0, y + row)
      hl.addColorStop(0, '#5fb3ff')
      hl.addColorStop(1, '#1a6fdc')
      g.fillStyle = hl
      g.fillRect(0, y, listW, row)
    }
    g.fillStyle = i === selected ? '#ffffff' : '#111111'
    g.font = `700 ${row * 0.52}px ${UI_FONT}`
    g.fillText(m, W * 0.03, y + row / 2 + 1)
    g.fillStyle = i === selected ? '#ffffff' : '#9aa0aa'
    g.fillText('›', listW - W * 0.045, y + row / 2)
  })
  // album art (right half)
  const art = albumCanvas(album, 512)
  g.drawImage(art, 40, 40, 432, 432, listW, bar, W - listW, H - bar)
  g.fillStyle = 'rgba(0,0,0,0.18)'
  g.fillRect(listW, bar, 3, H - bar)
}

export function screenCanvas() {
  return makeCanvas(1024, 768).c
}

// ------------------------------------------------------------------ click wheel labels
export function wheelTexture() {
  const S = 1024
  const { c, g } = makeCanvas(S, S)
  const col = '#a3a5ad'
  g.fillStyle = col
  g.strokeStyle = col
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `600 ${S * 0.052}px ${UI_FONT}`
  ;(g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '6px'
  g.fillText('MENU', S / 2, S * 0.135)
  const tri = (x: number, y: number, dir: 1 | -1, h: number) => {
    g.beginPath()
    g.moveTo(x, y - h / 2)
    g.lineTo(x + dir * h * 0.8, y)
    g.lineTo(x, y + h / 2)
    g.closePath()
    g.fill()
  }
  const h = S * 0.042
  // previous  |◀◀
  g.fillRect(S * 0.075, S / 2 - h / 2, 6, h)
  tri(S * 0.085 + h * 0.8, S / 2, -1, h)
  tri(S * 0.085 + h * 1.6, S / 2, -1, h)
  // next  ▶▶|
  tri(S * 0.925 - h * 1.6, S / 2, 1, h)
  tri(S * 0.925 - h * 0.8, S / 2, 1, h)
  g.fillRect(S * 0.925 - 6, S / 2 - h / 2, 6, h)
  // play / pause
  tri(S / 2 - h * 0.9, S * 0.87, 1, h)
  g.fillRect(S / 2 + h * 0.15, S * 0.87 - h / 2, 7, h)
  g.fillRect(S / 2 + h * 0.45, S * 0.87 - h / 2, 7, h)
  return toTexture(c)
}

// ------------------------------------------------------------------ soft glow + glass sheen
export function glowTexture() {
  const S = 256
  const { c, g } = makeCanvas(S, S)
  const rg = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  rg.addColorStop(0, 'rgba(255,255,255,1)')
  rg.addColorStop(0.35, 'rgba(255,255,255,0.35)')
  rg.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = rg
  g.fillRect(0, 0, S, S)
  return toTexture(c, false)
}

export function sheenTexture() {
  const S = 256
  const { c, g } = makeCanvas(S, S)
  const lg = g.createLinearGradient(0, 0, S, S)
  lg.addColorStop(0, 'rgba(255,255,255,0.0)')
  lg.addColorStop(0.32, 'rgba(255,255,255,0.0)')
  lg.addColorStop(0.42, 'rgba(255,255,255,0.55)')
  lg.addColorStop(0.5, 'rgba(255,255,255,0.08)')
  lg.addColorStop(1, 'rgba(255,255,255,0.0)')
  g.fillStyle = lg
  g.fillRect(0, 0, S, S)
  return toTexture(c, false)
}
