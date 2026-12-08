# PodLoader website

The landing page for PodLoader ("drop your music onto your iPod nano"): a scroll-driven 3D presentation of the iPod and the app, ending in the download. It has optional background music ("Relaxing" by AtlasAudio, `public/audio/`), started from the sound button in the header.

Built with Vite, React, TypeScript, three.js (React Three Fiber + Drei) and GSAP ScrollTrigger.

## Run it

```
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Download link

The Download buttons point to `release/PodLoader-Setup.exe` in the GitHub repository. To use another address,
copy `.env.example` to `.env` and change `VITE_DOWNLOAD_URL`, then build again. The link only works for visitors
once the repository is public.

To host the site under a sub-path (for example GitHub Pages at `/PodLoader/`), build with `BASE_PATH=/PodLoader/`.

## How it is put together

| Folder / file | What it does |
| --- | --- |
| `src/three/store.ts` | The page sections in order (`SECTION_IDS`) and one scroll pose per section (iPod, camera, lights) for each layout: desktop, tablet, mobile. A new section needs its id here and a pose in every layout |
| `src/animation/ScrollAnimationController.ts` | The master scroll timeline, text reveals and the page-load intro |
| `src/three/Ipod3DScene.tsx` | The fixed 3D stage: lights, studio reflections, floor, camera rig |
| `src/three/IpodModel.tsx` | The iPod, modelled in code (no model file) |
| `src/three/OrbitalRing.tsx`, `Platform.tsx`, `AlbumPanels.tsx` | The purple orbit, gallery stage and floating album screens |
| `src/three/textures.ts`, `albums.ts` | Screen, click wheel and placeholder album art, drawn on canvas |
| `src/components/` | Navbar and the page sections: hero, design, Why PodLoader, music gallery, the app (screenshots), download |
| `public/screenshots/` | Screenshots of the desktop app (1600 px and 960 px JPEGs; the iPod ID is blurred) |
| `src/styles/global.css` | All styling |

The scroll timeline writes target values; the scene eases towards them every frame and adds the intro, idle
float and pointer follow on top, so mouse effects never fight the scroll animation. Scrolling up plays it all
in reverse. With "reduce motion" switched on in the OS, the intro, float, pointer effects and text animations
are turned off.

To replace the procedural iPod with a real model, load a GLB in `IpodModel.tsx` (for example with Drei's
`useGLTF`) and keep the outer `group`: the animation moves that group, not the model inside it.
