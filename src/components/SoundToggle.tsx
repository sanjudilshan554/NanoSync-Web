import { useEffect, useState } from 'react'
import { music } from '../audio/music'

/** Header button that plays or pauses the background music; its bars move while the music plays. */
export function SoundToggle() {
  const [on, setOn] = useState(music.playing)
  useEffect(() => music.subscribe(setOn), [])
  return (
    <button
      type="button"
      className={`sound${on ? ' is-on' : ''}`}
      onClick={() => music.toggle()}
      aria-pressed={on}
      aria-label={on ? 'Pause background music' : 'Play background music'}
      title={on ? 'Pause music: "Relaxing" by AtlasAudio' : 'Play music: "Relaxing" by AtlasAudio'}
      data-music
    >
      <span className="sound__bars" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="sound__label">{on ? 'Music on' : 'Music off'}</span>
    </button>
  )
}
