import { DOWNLOAD_URL } from '../config'
import { ArrowRightIcon, DownloadIcon } from './Icons'

export function HeroSection() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title">
      <div className="section__inner hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--wide" data-intro="label">Timeless music. Forever.</p>
          <h1 id="hero-title" className="hero__title" data-intro="title">
            <span className="hero__word">iPod</span>
            <span className="hero__sub">in a new dimension</span>
          </h1>
          <p className="lead" data-intro="desc">
            Experience the iconic iPod like never before with stunning 3D visuals and smooth animations.
          </p>
          <div data-intro="cta">
            <a className="btn btn--glow" href={DOWNLOAD_URL} download>
              <DownloadIcon /> <span>Download Now</span> <ArrowRightIcon />
            </a>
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
