// Placeholder album artwork, painted with the 2D canvas. No three.js here, so the page text can import it
// without pulling the 3D engine into the first download.
export const UI_FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif"

// ------------------------------------------------------------------ album artwork (placeholders)
export type Album = { title: string; artist: string; paint: (g: CanvasRenderingContext2D, s: number) => void }

function grain(g: CanvasRenderingContext2D, s: number, amount: number) {
  const img = g.getImageData(0, 0, s, s)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount
    d[i] += n
    d[i + 1] += n
    d[i + 2] += n
  }
  g.putImageData(img, 0, 0)
}

function vgrad(g: CanvasRenderingContext2D, s: number, stops: [number, string][]) {
  const lg = g.createLinearGradient(0, 0, 0, s)
  stops.forEach(([o, c]) => lg.addColorStop(o, c))
  g.fillStyle = lg
  g.fillRect(0, 0, s, s)
}

export const ALBUMS: Album[] = [
  {
    title: 'Midnight Echo', artist: 'Luna Vale',
    paint(g, s) {
      vgrad(g, s, [[0, '#16102a'], [1, '#040308']])
      const sun = g.createLinearGradient(0, s * 0.25, 0, s * 0.75)
      sun.addColorStop(0, '#e9e2ff')
      sun.addColorStop(1, '#7c3aed')
      g.fillStyle = sun
      g.beginPath()
      g.arc(s / 2, s * 0.52, s * 0.26, 0, Math.PI * 2)
      g.fill()
      g.fillStyle = '#05040a'
      for (let i = 0; i < 7; i++) g.fillRect(0, s * (0.55 + i * 0.035), s, 3 + i * 1.6)
    },
  },
  {
    title: 'Neon Avenue', artist: 'The Night Drive',
    paint(g, s) {
      vgrad(g, s, [[0, '#07060d'], [0.55, '#1b0f33'], [0.56, '#09070f'], [1, '#050409']])
      g.strokeStyle = 'rgba(167,139,250,0.75)'
      g.lineWidth = 2
      const hy = s * 0.56
      for (let i = -12; i <= 12; i++) {
        g.beginPath()
        g.moveTo(s / 2 + i * 6, hy)
        g.lineTo(s / 2 + i * 70, s)
        g.stroke()
      }
      for (let k = 1; k < 9; k++) {
        const y = hy + Math.pow(k / 9, 2) * (s - hy)
        g.beginPath()
        g.moveTo(0, y)
        g.lineTo(s, y)
        g.stroke()
      }
      const glow = g.createRadialGradient(s / 2, hy, 0, s / 2, hy, s * 0.5)
      glow.addColorStop(0, 'rgba(192,132,252,0.55)')
      glow.addColorStop(1, 'rgba(192,132,252,0)')
      g.fillStyle = glow
      g.fillRect(0, 0, s, s)
    },
  },
  {
    title: 'Silver Waves', artist: 'Arden Cole',
    paint(g, s) {
      vgrad(g, s, [[0, '#e9e9ee'], [1, '#8d8d99']])
      g.strokeStyle = 'rgba(20,20,28,0.75)'
      g.lineWidth = 2
      for (let k = 0; k < 26; k++) {
        g.beginPath()
        for (let x = 0; x <= s; x += 4) {
          const y = s * 0.2 + k * 12 + Math.sin(x / 60 + k * 0.35) * 22 * Math.sin(k / 8)
          if (x === 0) g.moveTo(x, y)
          else g.lineTo(x, y)
        }
        g.stroke()
      }
    },
  },
  {
    title: 'Afterglow', artist: 'Mira Sol',
    paint(g, s) {
      g.fillStyle = '#050407'
      g.fillRect(0, 0, s, s)
      const blob = (x: number, y: number, r: number, c: string) => {
        const rg = g.createRadialGradient(x, y, 0, x, y, r)
        rg.addColorStop(0, c)
        rg.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = rg
        g.fillRect(0, 0, s, s)
      }
      blob(s * 0.35, s * 0.4, s * 0.5, 'rgba(139,92,246,0.9)')
      blob(s * 0.7, s * 0.62, s * 0.45, 'rgba(59,130,246,0.65)')
      blob(s * 0.55, s * 0.25, s * 0.3, 'rgba(244,114,182,0.55)')
      grain(g, s, 26)
    },
  },
  {
    title: 'Static Hearts', artist: 'Kovak',
    paint(g, s) {
      g.fillStyle = '#0b0b0e'
      g.fillRect(0, 0, s, s)
      grain(g, s, 70)
      g.fillStyle = '#f4f4f6'
      g.font = `800 ${s * 0.2}px ${UI_FONT}`
      g.textAlign = 'center'
      g.fillText('STATIC', s / 2, s * 0.5)
      g.fillStyle = '#a78bfa'
      g.fillRect(s * 0.2, s * 0.56, s * 0.6, 6)
    },
  },
  {
    title: 'Low Light', artist: 'Nocturne Club',
    paint(g, s) {
      vgrad(g, s, [[0, '#18181d'], [1, '#060608']])
      g.fillStyle = '#020203'
      g.beginPath()
      g.arc(s / 2, s / 2, s * 0.38, 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = 'rgba(255,255,255,0.06)'
      for (let r = s * 0.14; r < s * 0.37; r += 5) {
        g.beginPath()
        g.arc(s / 2, s / 2, r, 0, Math.PI * 2)
        g.stroke()
      }
      g.fillStyle = '#7c3aed'
      g.beginPath()
      g.arc(s / 2, s / 2, s * 0.11, 0, Math.PI * 2)
      g.fill()
      g.fillStyle = '#0b0b0e'
      g.beginPath()
      g.arc(s / 2, s / 2, 7, 0, Math.PI * 2)
      g.fill()
    },
  },
  {
    title: 'Glass Garden', artist: 'Elune',
    paint(g, s) {
      g.fillStyle = '#0c0c10'
      g.fillRect(0, 0, s, s)
      const n = 7
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const v = 40 + ((i * 37 + j * 53) % 140)
          g.fillStyle = `rgb(${v},${v},${v + 12})`
          const x = (i / n) * s, y = (j / n) * s, w = s / n
          g.beginPath()
          if ((i + j) % 2) { g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x, y + w) }
          else { g.moveTo(x + w, y); g.lineTo(x + w, y + w); g.lineTo(x, y + w) }
          g.fill()
        }
      g.fillStyle = 'rgba(167,139,250,0.35)'
      g.fillRect(0, 0, s, s)
    },
  },
  {
    title: 'Golden Era', artist: 'The Revivals',
    paint(g, s) {
      vgrad(g, s, [[0, '#2a2118'], [1, '#0b0907']])
      g.strokeStyle = 'rgba(234,205,160,0.55)'
      g.lineWidth = 3
      for (let k = 1; k < 9; k++) {
        const w = k * s * 0.09
        g.strokeRect(s / 2 - w / 2, s / 2 - w / 2, w, w)
      }
      grain(g, s, 20)
    },
  },
]
