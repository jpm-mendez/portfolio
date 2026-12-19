<div align="center">

<a href="https://jpm-mendez.github.io/portfolio/">
  <img src="showcase/github/jpm/jpm-opening-dark.webp" alt="John Paulo Mendez portfolio opening — concentric Ringwriter typography in dark mode" width="100%">
</a>

# John Paulo Mendez · Portfolio

**Seven real projects. Live WebGL typography, custom card animations, and glass UI transitions.**<br>
3rd Year Computer Science student from the Philippines.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0ea5e9?logo=githubpages&logoColor=white)](https://jpm-mendez.github.io/portfolio/)
[![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-20232a?logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-20232a?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-20232a?logo=vite&logoColor=bd34fe)](https://vite.dev/)

[**Live Demo ↗**](https://jpm-mendez.github.io/portfolio/) · [Screenshots](#screenshots) · [Projects](#featured-projects) · [Animation & Motion](#animation--motion-choices) · [Controls](#controls) · [Run Locally](#run-locally) · [Architecture](#architecture)

</div>

---

## Live Demo

- **Site:** https://jpm-mendez.github.io/portfolio/
- **GitHub:** https://github.com/jpm-mendez
- **Email:** [paulomendez0927@gmail.com](mailto:paulomendez0927@gmail.com) *(opens Gmail compose on desktop, `mailto:` on touch devices)*

Automatically built and deployed to GitHub Pages via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on push to `main`.

---

## Screenshots

### Opening (Dark & Light)

| Dark mode | Light mode |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-opening-dark.webp" alt="Dark Ringwriter opening with concentric typography" width="100%"> | <img src="showcase/github/jpm/jpm-opening-light.webp" alt="Light Ringwriter opening with concentric typography" width="100%"> |

### Project Reel (All 7 Projects)

| Portfolio | Miku Desktop |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-projects-portfolio.webp" alt="Portfolio slide with interactive gravity letters box" width="100%"> | <img src="showcase/github/jpm/jpm-projects-miku-desktop.webp" alt="Miku Desktop slide with cyan perimeter glow" width="100%"> |

| MikuBoard | Hermes Workspace |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-projects-mikuboard.webp" alt="MikuBoard slide with chibi artwork and animated preview" width="100%"> | <img src="showcase/github/jpm/jpm-projects-hermes.webp" alt="Hermes Workspace slide with interactive window tilt" width="100%"> |

| FeliVet Insight | Codex × Hermes |
|:---:|:---:|
| <img src="showcase/github/jpm/jpm-projects-felivet.webp" alt="FeliVet Insight slide" width="100%"> | <img src="showcase/github/jpm/jpm-projects-codex-hermes.webp" alt="Codex x Hermes slide with GPU light sweep" width="100%"> |

<p align="center">
  <img src="showcase/github/jpm/jpm-projects-github.webp" alt="GitHub Profile slide with contribution calendar" width="52%">
</p>

### Glass Panes & Themes

| Settings (Light) | Settings (Dark) | About Me |
|:---:|:---:|:---:|
| <img src="showcase/github/jpm/jpm-settings-light.webp" alt="Light Settings glass pane" width="100%"> | <img src="showcase/github/jpm/jpm-settings-dark.webp" alt="Dark Settings glass pane" width="100%"> | <img src="showcase/github/jpm/jpm-about-dark.webp" alt="About me glass pane for John Paulo Mendez" width="100%"> |

<details>
<summary><strong>Mobile Portrait Gallery (390×844)</strong></summary>

<br>

<p align="center">
  <img src="showcase/github/jpm/jpm-mobile-opening.webp" alt="Mobile portrait opening" width="32%">
  <img src="showcase/github/jpm/jpm-mobile-projects.webp" alt="Mobile portrait project reel" width="32%">
</p>

</details>

---

## Featured Projects

| # | Project | Type | Description | Link |
|:---:|:---|:---|:---|:---|
| 1 | **Portfolio** | Interactive (`gravity`) | Interactive 3D typographic intro, scrolling reel, and live glass controls. | [Repository](https://github.com/jpm-mendez/portfolio) |
| 2 | **Miku Desktop** | Desktop (`media` video) | Hatsune Miku themed Arch Linux and Hyprland desktop built on Quickshell. | [Repository](https://github.com/jpm-mendez/miku-hyprland-setup) |
| 3 | **MikuBoard** | Desktop (`media` SVG) | Real-time RVC v2 voice conversion, hotkey soundboard, and virtual mic routing. | [Repository](https://github.com/jpm-mendez/MikuBoard) |
| 4 | **Hermes Workspace** | Web (`media` SVG) | Local conversations, persistent projects, and explicit boundaries. | [Repository](https://github.com/jpm-mendez/hermes-workspace) |
| 5 | **FeliVet Insight** | Web (`media` SVG) | On-device feline skin screening with YOLOv11 and clinical triage. | [Repository](https://github.com/jpm-mendez/Felivet) |
| 6 | **Codex × Hermes** | CLI (`media` SVG) | Authority-aware local inference offload for Codex. | [Repository](https://github.com/jpm-mendez/codex-hermes-router) |
| 7 | **GitHub Profile** | Documentation (`activity`) | Documentation linking my public work and verified contribution calendar. | [Profile](https://github.com/jpm-mendez) |

---

## Animation & Motion Choices

Each view and project card uses a tailored animation built directly into the renderer, with explicit motion and accessibility controls:

| Feature / Card | Animation & Interaction Details | Option / Fallback |
|:---|:---|:---|
| **Ringwriter Opening** | Concentric rotating rings of type (`JOHN PAULO MENDEZ SELECT A PROJECT`). Scrolling builds bounded zoom momentum; opposite scroll brakes before reversing. Press-and-hold stops spin with a tremble and rubber-stretch sound, then snaps and reverses direction on release. | Simplifies when **Less motion** or `prefers-reduced-motion: reduce` is enabled. |
| **Miku Desktop** | Plays the full 1080p recording (`miku-desktop.webm` / `miku-desktop.mp4`) on pointer hover over the card, with a crisp WebP poster still (`miku-desktop-poster.webp`). | Poster still stays visible when idle or on devices without video playback. |
| **MikuBoard (`bannerFrames.ts`)** | Pre-splits the 1.3s animated SVG loop into 13 rasterized frames (`100 ms` per frame) so playback swaps cached textures smoothly with zero per-frame uploads. Plays on hover on desktop and automatically on touch screens (scaled up to 2×). | Stops when **Less motion** is on or the tab is hidden. |
| **Hermes Workspace (`windowTilt.ts`)** | GPU shader isolates the inner app window region (`431,162` → `1223,558` in `1280×720` coordinates) and tilts only that window toward the mouse with inverse perspective (`0.26 rad` edge tilt). | Stays flat when pointer is away or **Less motion** is enabled. |
| **Codex × Hermes (`flashSweep.ts`)** | GPU light-sweep shader paints a diagonal blue/white highlight across the dark lettering on a `2.8 s` loop (active during the first `45%` of each cycle). | Static crisp banner when disabled or reduced motion is active. |
| **Portfolio Card (`PortfolioGravity`)** | Interactive native DOM gravity-letters box — click anywhere inside the box to interact with the physics typography. | Crisp readable text in both light and dark themes. |
| **Flying-Pane Glass Transitions** | Opening/closing **Projects**, **About me**, **Settings**, and the mobile nav menu animates instanced tile assembly and retraction. | Respects **Less motion** and reduced-transparency preferences. |
| **Liquid Glass & Backdrop Refraction** | Real-time WebGL refraction (`GlassLayer`) paired with `GlassDomMirror` so dialog panes refract underlying content without blurring foreground controls. | Falls back to solid surfaces under `prefers-reduced-transparency: reduce` or `forced-colors: active`. |
| **Theme Buddy Toggle** | Floating bottom-left buddy switches **Light / Dark** mode using a single RAF-interpolated theme mix shared across CSS, shaders, and panes. | Saved in `localStorage` (`portfolio:experience-settings:v1`). |
| **Elastic Sliders (`AngrySlider`)** | **Brightness** (`80–140%`, default `100%`) and **Sound volume** (`0–100%`, default `35%`) sliders with spring return. | **Reset settings** restores brightness, volume, and motion mode without changing the active theme. |
| **Position Rail & Hover Trail** | 21-tick proximity wave showing active reel position alongside pointer-reactive hover glow and perimeter lighting. | Respects **Less motion**. |
| **Audio Cues** | User-activated UI feedback sounds, intro hold/release stretch audio, and bounded audio voices. | Controlled via **Sound volume** (`0–100%`). |

### Motion & Accessibility Options
- **Less motion** toggle inside **Settings** overrides decorative animations with calm transitions.
- Honors **`prefers-reduced-motion: reduce`**, **`prefers-reduced-transparency: reduce`**, and **`forced-colors: active`**.
- **Static fallback** preserves all project titles, descriptions, links, and navigation when WebGL is unavailable.

---

## Controls

| Where | Input | Result |
|:---|:---|:---|
| **Opening** | Scroll; `+` / `-`; `0` | Zoom through the rings; reset the zoom |
| **Opening** | Deliberate hold; release | Brake spin/zoom, build letter tremble, then snap and reverse |
| **Opening** | Short click/tap; `Enter` or `Space` | Enter the project reel |
| **Navigation** | `Projects` / `About me` / `Settings` / `Contact` | Open the matching glass pane or email compose |
| **Project reel** | Scroll or click a rail marker | Browse or jump to any of the 7 projects |
| **Project preview** | Hover with a pointer | Play/animate the project preview (video, frames, tilt, or light sweep) |
| **Portfolio card** | Click anywhere inside the box | Trigger gravity-letter physics |
| **Project** | `View resource` | Open the selected project's repository |
| **Dialogs** | `Close` or `Escape` | Dismiss the pane and restore focus |
| **Settings** | Drag a slider or use arrow keys | Adjust **Brightness**, **Sound volume**, or **Less motion** |
| **Theme buddy** | Click | Switch between **Light** and **Dark** mode |
| **About me** | `Return to the start` | Replay the Ringwriter opening |

---

## Run Locally

Requires Node.js 24 and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev -- --port 4174 --strictPort
```

Open **http://127.0.0.1:4174/**.

### Production Build & Preview

```sh
npm run typecheck
npm run build
npm run preview -- --port 4175 --strictPort
```

---

## Architecture

| Layer | Source | Responsibility |
|:---|:---|:---|
| **Application** | [`src/app`](src/app) | Intro, reel, navigation, panes, gravity & activity cards |
| **State & motion** | [`src/core`](src/core), [`src/hooks`](src/hooks) | Routing, preferences, theme mix, mail link helper, slider & dialog flight hooks |
| **Rendering** | [`src/experience`](src/experience) | Three.js / R3F `HubScene`, `Ringwriter`, `GlassLayer`, `bannerFrames`, `windowTilt`, `flashSweep` |
| **Audio** | [`src/audio`](src/audio) | User-activated playback and bounded interaction voices |
| **Content & assets** | [`src/content`](src/content), [`public/assets`](public/assets) | Project catalogue, preview videos/SVGs, profile icons, and notices |
| **Deployment** | [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Automated Vite build and GitHub Pages deployment |

---

## Credits

- Portfolio implementation, customization, and content: **John Paulo Mendez** ([jpm-mendez](https://github.com/jpm-mendez)).
- Full third-party interaction studies, shader notices, fonts, and audio attributions: see the live site's [`/credits`](https://jpm-mendez.github.io/portfolio/credits) page, [`public/licenses`](public/licenses), and [`public/assets/notices`](public/assets/notices).
