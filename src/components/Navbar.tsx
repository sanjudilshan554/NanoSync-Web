import { useEffect, useState } from 'react'
import { DOWNLOAD_URL } from '../config'
import { DownloadIcon, Logo } from './Icons'
import { SoundToggle } from './SoundToggle'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'why', label: 'Why PodLoader' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'app', label: 'The App' },
  { id: 'download', label: 'Download' },
]

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const mid = window.innerHeight * 0.45
      let current = 'home'
      for (const l of LINKS) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top <= mid) current = l.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <a className="nav__brand" href="#home" onClick={(e) => (e.preventDefault(), scrollToSection('home'))} aria-label="PodLoader home">
        <Logo size={30} />
        <span>PodLoader</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? 'is-active' : undefined}
            aria-current={active === l.id ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault()
              scrollToSection(l.id)
            }}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav__actions">
        <SoundToggle />
        <a className="btn btn--ghost btn--sm" href={DOWNLOAD_URL} download>
          Get It Now <DownloadIcon size={16} />
        </a>
      </div>
    </header>
  )
}
