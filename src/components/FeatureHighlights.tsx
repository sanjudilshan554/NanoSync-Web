import { BatteryIcon, FeatherIcon, MusicIcon } from './Icons'

const FEATURES = [
  { icon: <MusicIcon />, title: 'Your Music', rest: 'Anywhere' },
  { icon: <FeatherIcon />, title: 'Lightweight', rest: 'Design' },
  { icon: <BatteryIcon />, title: 'Long Battery', rest: 'Life' },
]

export function FeatureHighlights() {
  return (
    <ul className="features">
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
    </ul>
  )
}
