// Site configuration. Values can be overridden at build time with a .env file (see .env.example).

/** Where the Download buttons point: the real PodLoader installer. */
export const DOWNLOAD_URL: string =
  import.meta.env.VITE_DOWNLOAD_URL ||
  'https://github.com/sanjudilshan554/NanoSync/raw/main/release/PodLoader-Setup.exe'

/** Project page (source code, releases). */
export const REPO_URL: string = import.meta.env.VITE_REPO_URL || 'https://github.com/sanjudilshan554/NanoSync'

/** The developer's portfolio. */
export const DEVELOPER_URL = 'https://sanjudilshan.online/'
