import { REPO_URL } from '../config'
import { GithubIcon } from './Icons'

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} NanoSync · Developed by Sanju Dilshan</p>
      <a href={REPO_URL} target="_blank" rel="noreferrer" className="footer__link">
        <GithubIcon /> Source on GitHub
      </a>
      <p className="footer__legal">
        NanoSync is an independent project and is not affiliated with or endorsed by Apple Inc. iPod is a trademark of Apple Inc.
      </p>
    </footer>
  )
}
