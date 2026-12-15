<div align="center">

> [Live portfolio](https://jpm-mendez.github.io/portfolio/) · [GitHub profile](https://github.com/jpm-mendez)

<a href="https://jpm-mendez.github.io/portfolio/">
  <img src="showcase/github/portfolio-current-intro-v282.gif" alt="Portfolio intro — continuous ring typography" width="100%">
</a>

# John Paulo Mendez · Portfolio

**Seven real projects. Direct links to the work.**<br>
An interactive 3D portfolio with a living typographic opening, a scrolling project reel, and direct project links.

[![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-20232a?logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-20232a?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-20232a?logo=vite&logoColor=bd34fe)](https://vite.dev/)

[**Open the portfolio ↗**](https://jpm-mendez.github.io/portfolio/) · [Projects](#projects) · [Controls](#controls) · [Run locally](#run-locally) · [Architecture](#architecture) · [Credits](#credits)

</div>

## Projects

1. **[Portfolio](https://github.com/jpm-mendez/portfolio)** — Interactive 3D typographic intro, scrolling reel, and live glass controls.
2. **[Miku Desktop](https://github.com/jpm-mendez/miku-hyprland-setup)** — Hatsune Miku themed Arch Linux and Hyprland desktop built on Quickshell.
3. **[MikuBoard](https://github.com/jpm-mendez/MikuBoard)** — Real-time RVC v2 voice conversion, hotkey soundboard, and virtual mic routing for Windows.
4. **[Hermes Workspace](https://github.com/jpm-mendez/hermes-workspace)** — Local conversations, persistent projects, and explicit permission boundaries.
5. **[FeliVet Insight](https://github.com/jpm-mendez/Felivet)** — On-device feline skin screening with YOLOv11 and clinical triage.
6. **[Codex × Hermes](https://github.com/jpm-mendez/codex-hermes-router)** — Authority-aware local inference offload for Codex.
7. **[GitHub Profile](https://github.com/jpm-mendez)** — Documentation linking my public work.

## The experience

The opening is an infinite field of type. Rings fill the field around a small calm centre. Scroll to build bounded zoom momentum; opposite scrolling brakes before reversing. Hold to stop the spin and build a rubber-stretch sound and pressure tremble, then release for a short snap, letter rebound and direction reversal, then enter the project reel.

## Controls

| Where | Input | Result |
|:---|:---|:---|
| Opening | Scroll; plus/minus; zero | Zoom through the rings; reset the zoom |
| Opening | Deliberate hold; release | Brake spin/zoom, sustain a small letter tremble, then shuffle and reverse |
| Opening | Short click/tap; Enter or Space | Enter the project reel without a mandatory loader |
| Navigation | Projects | Enter the project reel |
| Project reel | Scroll or select a rail marker | Browse or select a project |
| Project preview | Hover with a pointer | Play/animate its preview |
| Project | Explore | Open the selected project's repository |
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

Open **http://127.0.0.1:4174/**. For a production build:

```sh
npm run build
npm run preview -- --port 4175 --strictPort
```

## Architecture

| Layer | Source | Responsibility |
|:---|:---|:---|
| Application | [`src/app`](src/app) | Intro, reel, navigation, panes and explicit user actions |
| State and motion | [`src/core`](src/core), [`src/hooks`](src/hooks) | Routing, preferences, input ownership, rail stability and slider flight |
| Rendering | [`src/experience`](src/experience) | Three.js / React Three Fiber typography, previews and glass |
| Audio | [`src/audio`](src/audio) | User-activated playback and bounded interaction voices |
| Content | [`src/content`](src/content), [`public/assets`](public/assets) | Project records, preview media and source notices |
| Deployment | [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Automated Vite build and GitHub Pages deployment |

## Credits

- Portfolio implementation and content: **John Paulo Mendez**.
- Fonts, audio assets, and third-party notices: see [`public/licenses`](public/licenses) and [`public/assets/notices`](public/assets/notices).
