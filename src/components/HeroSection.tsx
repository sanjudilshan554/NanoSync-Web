import { DOWNLOAD_URL } from '../config'
import { ArrowRightIcon, DownloadIcon } from './Icons'

export function HeroSection() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title">
      <div className="section__inner hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--wide" data-intro="label">No iTunes needed</p>
          <h1 id="hero-title" className="hero__title" data-intro="title">
            <span className="hero__word">PodLoader</span>
            <span className="hero__sub">Drop your music onto your iPod nano.</span>
          </h1>
          <p className="lead" data-intro="desc">
            Drag in songs, videos and photos, press Sync, and they're on your iPod nano 3rd generation. No iTunes, no
            driver hunting, no damaged libraries.
          </p>
          <div className="hero__cta" data-intro="cta">
            <a className="btn btn--glow" href={DOWNLOAD_URL} download>
              <DownloadIcon /> <span>Download for Windows</span> <ArrowRightIcon />
            </a>
            <span className="hero__meta">Free · Windows 10 and 11</span>
          </div>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden>
        <span className="scroll-hint__mouse"><span /></span>
        Scroll to explore
      </div>
    </section>
  )
}
