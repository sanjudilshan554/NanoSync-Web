// Background music: "Relaxing" by AtlasAudio. Browsers only allow sound after the visitor interacts with the page,
// so it starts from the sound button in the header (or when the album carousel is turned), fades in and out,
// pauses while the tab is hidden, and remembers the visitor's choice. While it plays, its low frequencies are
// measured and written to motion.beat, which makes the 3D orbit ring and floor glow pulse gently.
import { motion } from '../three/store'

const SRC = `${import.meta.env.BASE_URL}audio/atlasaudio-relaxing.mp3`
const KEY = 'podloader-music'
const VOLUME = 0.45

type Listener = (playing: boolean) => void

let el: HTMLAudioElement | null = null
let analyser: AnalyserNode | null = null
let bins: Uint8Array<ArrayBuffer> | null = null
let ctx: AudioContext | null = null
let playing = false
let fadeRaf = 0
let levelRaf = 0
const listeners = new Set<Listener>()

function audio(): HTMLAudioElement {
  if (!el) {
    el = new Audio(SRC)
    el.loop = true
    el.preload = 'none'
    el.volume = 0
  }
  return el
}

function emit() {
  listeners.forEach((l) => l(playing))
}

function fadeTo(target: number, ms: number, done?: () => void) {
  const a = audio()
  cancelAnimationFrame(fadeRaf)
  const from = a.volume
  const t0 = performance.now()
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / ms)
    a.volume = from + (target - from) * k * k * (3 - 2 * k)
    if (k < 1) fadeRaf = requestAnimationFrame(step)
    else done?.()
  }
  fadeRaf = requestAnimationFrame(step)
}

/** Connects the analyser the first time (needs a user gesture, which play() always follows). */
function connect() {
  if (ctx || motion.reduced) return
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    const source = ctx.createMediaElementSource(audio())
    analyser = ctx.createAnalyser()
    analyser.fftSize = 256
    analyser.smoothingTimeConstant = 0.82
    bins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
    source.connect(analyser)
    analyser.connect(ctx.destination)
  } catch {
    ctx = null
    analyser = null
  }
}

function measure() {
  cancelAnimationFrame(levelRaf)
  const tick = () => {
    let level = 0
    if (playing && analyser && bins && !motion.reduced) {
      analyser.getByteFrequencyData(bins)
      let sum = 0
      for (let i = 1; i < 12; i++) sum += bins[i]
      level = Math.min(1, Math.max(0, (sum / 11 / 255 - 0.35) * 2.2))
    }
    // quick rise, slow release
    motion.beat += (level - motion.beat) * (level > motion.beat ? 0.35 : 0.06)
    if (playing || motion.beat > 0.002) levelRaf = requestAnimationFrame(tick)
    else motion.beat = 0
  }
  levelRaf = requestAnimationFrame(tick)
}

export const music = {
  get playing() {
    return playing
  },
  /** The visitor's last choice: 'on', 'off' or null (never chose). */
  get preference(): string | null {
    try {
      return localStorage.getItem(KEY)
    } catch {
      return null
    }
  },
  subscribe(l: Listener) {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
  async play(remember = true) {
    if (playing) return
    const a = audio()
    connect()
    playing = true
    emit()
    if (remember) savePreference('on')
    try {
      if (ctx?.state === 'suspended') await ctx.resume()
      await a.play()
      fadeTo(VOLUME, 1200)
      measure()
    } catch {
      // blocked (no user gesture yet) or the file could not load
      playing = false
      emit()
    }
  },
  pause(remember = true) {
    if (!playing) return
    playing = false
    emit()
    if (remember) savePreference('off')
    fadeTo(0, 500, () => {
      if (!playing) audio().pause()
    })
  },
  toggle() {
    if (playing) this.pause()
    else void this.play()
  },
}

function savePreference(v: string) {
  try {
    localStorage.setItem(KEY, v)
  } catch {
    /* private mode */
  }
}

// a visitor who turned the music on last time hears it again from their first click or key press
if (typeof window !== 'undefined') {
  if (music.preference === 'on') {
    const start = (e: Event) => {
      // the music controls handle their own clicks
      if ((e.target as Element | null)?.closest?.('[data-music]')) return
      window.removeEventListener('pointerdown', start)
      window.removeEventListener('keydown', start)
      if (!playing && music.preference === 'on') void music.play(false)
    }
    window.addEventListener('pointerdown', start)
    window.addEventListener('keydown', start)
  }
  document.addEventListener('visibilitychange', () => {
    if (!el || !playing) return
    if (document.hidden) el.pause()
    else void el.play().catch(() => {})
  })
}
