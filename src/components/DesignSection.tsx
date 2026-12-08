import { FeatureHighlights } from './FeatureHighlights'

export function DesignSection() {
  return (
    <section id="features" className="section design" aria-labelledby="design-title">
      <div className="section__inner design__inner">
        <div className="design__copy" data-reveal-group data-parallax>
          <p className="eyebrow eyebrow--line" data-reveal>How it works</p>
          <h2 id="design-title" className="h2" data-reveal>Drop. Sync. Play.</h2>
          <p className="lead" data-reveal>
            Plug in your iPod nano and PodLoader finds it by itself. Drop your files onto the window, press Sync, and
            take your music with you.
          </p>
          <FeatureHighlights />
        </div>
      </div>
    </section>
  )
}
