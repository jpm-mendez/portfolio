<div align="center">

> [Live portfolio](https://jpm-mendez.github.io/portfolio/) · [GitHub profile](https://github.com/jpm-mendez)

<a href="https://jpm-mendez.github.io/portfolio/">
  <img src="showcase/github/portfolio-current-intro-v282.gif" alt="Portfolio intro — continuous ring typography" width="100%">
</a>

# John Paulo Mendez · Portfolio

**Seven real projects. Direct links to the work.**<br>
An interactive 3D portfolio with a living typographic opening, a scrolling project reel, responsive light/dark controls, and direct project links.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0ea5e9?logo=githubpages&logoColor=white)](https://jpm-mendez.github.io/portfolio/)
[![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-20232a?logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-20232a?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-20232a?logo=vite&logoColor=bd34fe)](https://vite.dev/)

[**Open the portfolio ↗**](https://jpm-mendez.github.io/portfolio/) · [Showcase](#the-experience) · [Controls](#controls) · [Run locally](#run-locally) · [Architecture](#architecture) · [Credits](#credits)

<br>

<img src="showcase/github/jpm/jpm-projects-miku-desktop.webp" alt="The project reel: editorial typography, live WebGL previews, and position wave" width="100%">

*Real project imagery and interactive WebGL typography.*

</div>

## The experience

The opening is an infinite field of type. Rings fill the field around a small calm centre. Scroll to build bounded zoom momentum; opposite scrolling brakes before reversing. Hold to stop the spin and build a rubber-stretch sound and pressure tremble, then release for a short snap, letter rebound and direction reversal, then enter the project reel.

| Opening | Project reel |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-opening-dark.webp" alt="Dark Ringwriter opening with concentric type and portfolio navigation" width="100%"> | <img src="showcase/github/jpm/jpm-projects-mikuboard.webp" alt="Project reel presentation with animated preview and position wave" width="100%"> |
| Infinite type, pointer ripples and held zoom | Counter-traveling native text and media, hover previews and exact project position |

<a href="showcase/github/jpm/portfolio-demo.mp4">
  <img src="showcase/github/jpm/portfolio-demo.webp" alt="Browser recording of the portfolio: opening, entering the project reel, and flying-pane transitions (1920×1080, 30 fps)" width="100%">
</a>

A real browser recording of the opening, project reel entry, and glass pane transitions · [Watch full 1080p 60fps MP4 ↗](showcase/github/jpm/portfolio-demo.mp4)

### Light and dark

| Light | Dark |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-settings-light.webp" alt="Light Settings pane with brightness, volume, Less motion and Reset settings" width="100%"> | <img src="showcase/github/jpm/jpm-settings-dark.webp" alt="The same live-glass Settings pane in Dark mode" width="100%"> |

The theme buddy changes the appearance. Brightness, sound volume and Less motion control actual rendering and playback behavior. Elastic sliders keep their numeric values bounded while allowing the thumb to travel beyond the pane. Reset restores those three visible preferences without changing the selected theme.

<details>
<summary><strong>Portrait gallery</strong></summary>

<br>

<p align="center">
  <img src="showcase/github/jpm/jpm-mobile-opening.webp" alt="390 pixel portrait opening with mobile navigation" width="32%">
  <img src="showcase/github/jpm/jpm-mobile-projects.webp" alt="390 pixel portrait project reel" width="32%">
</p>

Mobile has its own composition, safe edge spacing, scrollable pane bodies and persistent Close controls. Keyboard access, reduced motion and a static graphics fallback preserve access to the real content.

</details>

## Built in

| Area | Behavior |
|:---|:---|
| Opening | Continuous sharp Ringwriter, slowly arriving outer rings, pressure hold and reversible zoom |
| Projects | Seven real entries, manual scrolling, hover media/video/shader animations and direct selection |
| Position rail | Displayed-position bulge on 21 fine ticks, stronger pointer hover and settled project markers |
| Panes | Real-content flying-pane tile animations, native controls, immediate dismissal and shared Close |
| Liquid glass | Real-time WebGL refraction (`GlassLayer`) paired with `GlassDomMirror` |
| Preferences | Light/dark theme buddy, bounded brightness (`80–140%`), sound volume (`0–100%`), Less motion and scoped Reset |
| Card motion | Tailored hover video, pre-split SVG frame playback, GPU window tilt, and diagonal light-sweep shaders |
| Resilience | Readiness-gated fades, reduced-motion/transparency support, and static graphics fallback |

## Controls

| Where | Input | Result |
|:---|:---|:---|
| Opening | Scroll; plus/minus; zero | Zoom through the rings; reset the zoom |
| Opening | Deliberate hold; release | Brake spin/zoom, sustain a small letter tremble, then shuffle and reverse |
| Opening | Short click/tap; Enter or Space | Enter the project reel without a mandatory loader |
| Navigation | Projects | Enter the project reel |
| Project reel | Scroll or select a rail marker | Browse or select a project |
| Project preview | Hover with a pointer | Play or animate the preview |
| Project | View resource | Open the selected project's repository |
| About / Projects / Settings | Close or Escape | Dismiss the pane and restore appropriate focus |
| Settings | Drag a slider; arrow keys when focused | Adjust brightness, sound volume, or Less motion |
| Theme buddy | Activate | Change light/dark appearance |
| About | Return to the start | Replay the opening explicitly |

## Run locally

Requires Node.js 24 and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev -- --port 4174 --strictPort
```

Open **http://127.0.0.1:4174/**. For a production build, use a free preview port:

```sh
npm run build
npm run preview -- --port 4175 --strictPort
```

WebGL support depends on the browser and GPU. With graphics unavailable, the fallback retains project content and links.

## Architecture

| Layer | Source | Responsibility |
|:---|:---|:---|
| Application | [`src/app`](src/app) | Intro, reel, navigation, panes and explicit user actions |
| State and motion | [`src/core`](src/core), [`src/hooks`](src/hooks) | Routing, preferences, input ownership, rail stability and slider flight |
| Rendering | [`src/experience`](src/experience) | Three.js / React Three Fiber typography, previews, shaders and glass |
| Audio | [`src/audio`](src/audio) | User-activated playback and bounded interaction voices |
| Content | [`src/content`](src/content), [`public/assets`](public/assets) | Project records, preview media and source notices |
| Deployment | [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Automated Vite build and GitHub Pages deployment |

React 19 · TypeScript 5.9 · Three.js 0.180 · React Three Fiber 9 · Motion 14 · Vite 7.

## Credits

- Portfolio customization and content: **John Paulo Mendez** ([jpm-mendez](https://github.com/jpm-mendez)).
- Email: [paulomendez0927@gmail.com](mailto:paulomendez0927@gmail.com) *(Gmail compose on desktop, `mailto:` on touch devices)*.
- Fonts, audio assets, interaction studies, and third-party notices: see the live site's [`/credits`](https://jpm-mendez.github.io/portfolio/credits) page, [`public/licenses`](public/licenses), and [`public/assets/notices`](public/assets/notices).
