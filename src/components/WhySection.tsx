import type { ReactNode } from 'react'
import { BoltIcon, FilmIcon, PhotosIcon, ShieldIcon, UnlinkIcon, UsbIcon } from './Icons'

const FIXES: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <UnlinkIcon />,
    title: 'No iTunes version issues',
    text: "Works with the iPod nano 3G's own library directly, so it never depends on which iTunes version you have, or whether iTunes is installed at all.",
  },
  {
    icon: <PhotosIcon />,
    title: 'Keep your photos, add new ones',
    text: 'Photos already on the iPod stay. Add new ones in a click and PodLoader makes the exact sizes the iPod needs, without changing your originals.',
  },
  {
    icon: <FilmIcon />,
    title: 'Automatic video converter',
    text: "Drop in MP4, MKV, AVI or WMV. Anything the iPod can't play is converted to its format during the sync, so it just plays. The free converter is set up for you the first time.",
  },
  {
    icon: <UsbIcon />,
    title: 'No missing-driver problems',
    text: "The iPod uses the USB driver built into Windows. Setup checks it, switches it back on if it's off and resets an iPod stuck with a driver error.",
  },
  {
    icon: <BoltIcon />,
    title: 'No more "iTunes not responding"',
    text: 'A small, native Windows app that opens in seconds: no huge library to load, no background services and no freezes mid-sync.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Protects your iPod library',
    text: "Every write is signed for your iPod and its library is backed up first. If an old tool damaged it, find lost songs or restore a backup in one click.",
  },
]

export function WhySection() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="section__inner">
        <div className="why__copy" data-reveal-group>
          <p className="eyebrow eyebrow--line" data-reveal>Why PodLoader</p>
          <h2 id="why-title" className="h2" data-reveal>The iTunes problems, fixed.</h2>
          <p className="lead" data-reveal>
            Made for the iPod nano 3rd generation and the way it was built to sync, so the troubles of today's iTunes simply don't
            apply. All wrapped in a fast, clean app with light and dark themes and drag and drop.
          </p>
          <ul className="fixes">
            {FIXES.map((f) => (
              <li key={f.title} className="fix" data-reveal>
                <span className="fix__icon">{f.icon}</span>
                <h3 className="fix__title">{f.title}</h3>
                <p className="fix__text">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
