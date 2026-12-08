import { FeatureHighlights } from './FeatureHighlights'

export function DesignSection() {
  return (
    <section id="features" className="section design" aria-labelledby="design-title">
      <div className="section__inner design__inner">
        <div className="design__copy" data-reveal-group data-parallax>
          <p className="eyebrow eyebrow--line" data-reveal>Iconic design</p>
          <h2 id="design-title" className="h2" data-reveal>Simple. Elegant. Timeless.</h2>
          <p className="lead" data-reveal>
            A perfect blend of style and technology, designed to fit in your pocket and your life.
          </p>
          <FeatureHighlights />
        </div>
      </div>
    </section>
  )
}
