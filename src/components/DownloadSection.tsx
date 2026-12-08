import { DOWNLOAD_URL } from '../config'
import { DownloadIcon, Logo } from './Icons'
import { Footer } from './Footer'

export function DownloadSection() {
  return (
    <section id="download" className="section download" aria-labelledby="download-title">
      <div className="section__inner download__inner">
        <div className="cta" data-reveal-group>
          <div className="cta__brand" data-reveal>
            <Logo size={52} />
            <div>
              <h2 id="download-title" className="cta__title">Get NanoSync Today</h2>
              <p className="cta__text">Download and start your musical journey.</p>
            </div>
          </div>
          <div className="cta__action" data-reveal>
            <a className="btn btn--white" href={DOWNLOAD_URL} download>
              <DownloadIcon /> Download Now
            </a>
            <span className="cta__meta">Free · Windows 10 and 11</span>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  )
}
