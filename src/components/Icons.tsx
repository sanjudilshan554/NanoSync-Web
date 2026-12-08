// Minimal line icons (1.5px strokes, currentColor).
type P = { size?: number }
const base = (size: number) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
})

export const DownloadIcon = ({ size = 18 }: P) => (
  <svg {...base(size)}><path d="M12 4v11" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></svg>
)
export const ArrowRightIcon = ({ size = 18 }: P) => (
  <svg {...base(size)}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
)
export const MusicIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>
)
export const FeatherIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}><path d="M20.2 3.8a6 6 0 0 0-8.5 0L5 10.5V19h8.5l6.7-6.7a6 6 0 0 0 0-8.5Z" /><path d="M16 8 2 22" /><path d="M17.5 15H9" /></svg>
)
export const BatteryIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}><rect x="2" y="7" width="17" height="10" rx="2.5" /><path d="M22 11v2" /><path d="M5.5 10.5v3M8.5 10.5v3M11.5 10.5v3" /></svg>
)
export const GithubIcon = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

/** The PodLoader app logo. */
export const Logo = ({ size = 28 }: P) => <img src={`${import.meta.env.BASE_URL}logo.png`} width={size} height={size} alt="" className="logo-img" />

// "Why PodLoader" icons
export const UnlinkIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><path d="M9 7H7a5 5 0 0 0 0 10h2" /><path d="M15 7h2a5 5 0 0 1 4.6 3" /><path d="M15 17h2" /><path d="m4 4 16 16" /></svg>
)
export const PhotosIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><rect x="3" y="5" width="15" height="13" rx="2.5" /><path d="M6.5 5V4a1 1 0 0 1 1-1H20a1 1 0 0 1 1 1v11.5a1 1 0 0 1-1 1h-2" /><circle cx="8" cy="10" r="1.5" /><path d="m3 16 4-4 4.5 4.5 2-2L18 18" /></svg>
)
export const FilmIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><rect x="2.5" y="5" width="13" height="14" rx="2.5" /><path d="m15.5 10 6-3.5v11l-6-3.5" /><path d="M7 12h4M9 10v4" /></svg>
)
export const UsbIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><path d="M12 3v15" /><circle cx="12" cy="19.5" r="1.8" /><path d="m9 6 3-3 3 3" /><path d="M12 13 7.5 10.5V8" /><rect x="6.3" y="6" width="2.4" height="2.4" rx=".4" /><path d="m12 11 4.5-2V7" /><circle cx="16.5" cy="6" r="1.2" /></svg>
)
export const BoltIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" /></svg>
)
export const ShieldIcon = ({ size = 22 }: P) => (
  <svg {...base(size)}><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.4-4.4" /></svg>
)
export const GlobeIcon = ({ size = 16 }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
)
export const SyncIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 3.5V8h4.5" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 20.5V16h-4.5" /></svg>
)
