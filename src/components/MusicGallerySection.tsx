import { ALBUMS } from '../three/albums'
import { music } from '../audio/music'
import { ArrowRightIcon } from './Icons'

type Props = { featured: number; onNext: () => void }

export function MusicGallerySection({ featured, onNext }: Props) {
  const album = ALBUMS[featured % ALBUMS.length]
  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="section__inner gallery__inner">
        <div className="gallery__copy" data-reveal-group data-parallax>
          <p className="eyebrow eyebrow--line" data-reveal>Your library</p>
          <h2 id="gallery-title" className="h2" data-reveal>
            Your whole library,
            <br />
            in your pocket
          </h2>
          <p className="lead" data-reveal>
            Songs, albums, videos and photos: everything you drop into PodLoader shows up on your iPod with its artwork, ready
            to play.
          </p>
          <div data-reveal className="gallery__actions">
            <button type="button" className="btn btn--ghost" onClick={() => {
                onNext()
                // "play an album": start the music too, unless the visitor switched it off
                if (!music.playing && music.preference !== 'off') void music.play()
              }}
              aria-controls="gallery-now"
              data-music
            >
              Next album <ArrowRightIcon />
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
