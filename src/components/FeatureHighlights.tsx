import { DownloadIcon, MusicIcon, SyncIcon } from './Icons'

const FEATURES = [
  { icon: <DownloadIcon size={24} />, title: 'Drop your', rest: 'files in' },
  { icon: <SyncIcon />, title: 'Sync in', rest: 'one click' },
  { icon: <MusicIcon />, title: 'Play it on', rest: 'your iPod' },
]

export function FeatureHighlights() {
  return (
    <ol className="features">
      {FEATURES.map((f) => (
        <li key={f.title} className="feature" data-reveal>
          <span className="feature__icon">{f.icon}</span>
          <span className="feature__text">
            {f.title}
            <br />
            {f.rest}
          </span>
        </li>
      ))}
    </ol>
  )
}
