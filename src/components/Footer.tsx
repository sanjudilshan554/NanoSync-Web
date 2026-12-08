import { DEVELOPER_URL, REPO_URL } from '../config'
import { GithubIcon, GlobeIcon } from './Icons'

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} PodLoader · Developed by{' '}
        <a href={DEVELOPER_URL} target="_blank" rel="noreferrer" className="footer__dev">
          Sanju Dilshan
        </a>
      </p>
      <a href={DEVELOPER_URL} target="_blank" rel="noreferrer" className="footer__link">
        <GlobeIcon /> sanjudilshan.online
      </a>
      <a href={REPO_URL} target="_blank" rel="noreferrer" className="footer__link">
        <GithubIcon /> Source on GitHub
      </a>
      <p className="footer__legal">
        Music: "Relaxing" by AtlasAudio. PodLoader is an independent project and is not affiliated with or endorsed by Apple Inc. iPod and iTunes are trademarks of Apple Inc.
      </p>
    </footer>
  )
}
