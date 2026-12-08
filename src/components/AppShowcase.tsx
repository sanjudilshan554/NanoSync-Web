import { useEffect, useRef, useState } from 'react'

const SHOTS = [
  { id: 'dashboard', label: 'Dashboard', text: 'Songs, videos, photos and storage at a glance, read live from the iPod.' },
  { id: 'music', label: 'Music', text: 'Add songs or whole folders, search your library and build playlists.' },
  { id: 'videos', label: 'Videos', text: "Add any video. Whatever the iPod can't play is converted during the sync." },
  { id: 'photos', label: 'Photos', text: 'The photos already on your iPod stay. Add new ones next to them.' },
  { id: 'settings', label: 'Settings', text: 'Light and dark themes, repair tools, library backups and automatic updates.' },
]

const src = (id: string, w?: number) => `${import.meta.env.BASE_URL}screenshots/${id}${w ? `-${w}` : ''}.jpg`

export function AppShowcase({ reduced }: { reduced: boolean }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const frame = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  // rotate through the screens while the section is on screen, until the visitor picks one
  useEffect(() => {
    const el = frame.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!auto || reduced || !visible) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % SHOTS.length), 5000)
    return () => window.clearInterval(t)
  }, [auto, reduced, visible])

  const pick = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <section id="app" className="section app" aria-labelledby="app-title">
      <div className="section__inner app__inner">
        <div className="app__copy" data-reveal-group>
          <p className="eyebrow eyebrow--line" data-reveal>The app</p>
          <h2 id="app-title" className="h2" data-reveal>Your iPod, all in one place.</h2>
          <p className="lead" data-reveal>
            A clear dashboard for your iPod nano. Add music, videos and photos, then press Sync.
          </p>
          <div className="app__tabs" role="tablist" aria-label="App screens" data-reveal>
            {SHOTS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`app-tab-${s.id}`}
                aria-selected={i === active}
                aria-controls="app-screen"
                className={`app__tab${i === active ? ' is-active' : ''}`}
                onClick={() => pick(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="app__caption" aria-live="polite" data-reveal>
            {SHOTS[active].text}
          </p>
        </div>
        <div className="app__frame" ref={frame} data-reveal-group>
          <div className="app__window" id="app-screen" role="tabpanel" aria-labelledby={`app-tab-${SHOTS[active].id}`} data-reveal>
            {SHOTS.map((s, i) => (
              <img
                key={s.id}
                className={`app__shot${i === active ? ' is-active' : ''}`}
                src={src(s.id)}
                srcSet={`${src(s.id, 960)} 960w, ${src(s.id)} 1600w`}
                sizes="(max-width: 1099px) 92vw, 760px"
                width={1600}
                height={841}
                loading="lazy"
                decoding="async"
                alt={i === active ? `PodLoader ${s.label} screen` : ''}
                aria-hidden={i !== active}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
