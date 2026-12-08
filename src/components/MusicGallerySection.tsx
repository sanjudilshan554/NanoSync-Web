import { ALBUMS } from '../three/albums'
import { ArrowRightIcon } from './Icons'

type Props = { featured: number; onNext: () => void }

export function MusicGallerySection({ featured, onNext }: Props) {
  const album = ALBUMS[featured % ALBUMS.length]
  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="section__inner gallery__inner">
        <div className="gallery__copy" data-reveal-group data-parallax>
          <p className="eyebrow eyebrow--line" data-reveal>Explore more</p>
          <h2 id="gallery-title" className="h2" data-reveal>
            A Better Way
            <br />
            to Enjoy Music
          </h2>
          <p className="lead" data-reveal>Browse your music, watch videos, and relive the golden era.</p>
          <div data-reveal className="gallery__actions">
            <button type="button" className="btn btn--ghost" onClick={onNext} aria-controls="gallery-now">
              View Gallery <ArrowRightIcon />
            </button>
            <p id="gallery-now" className="gallery__now" aria-live="polite">
              {featured > 0 ? (
                <>
                  Now playing <strong>{album.title}</strong> · {album.artist}
                </>
              ) : (
                'Turn the carousel to play an album'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
