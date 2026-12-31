import snapshot from './publicRepositories.json'
import order from './projectOrder.json'
import { withBase } from '../core/baseUrl'

export interface Project {
  id: string
  fullName: string
  title: string
  titleLines: string[]
  description: string
  kind: 'webgl' | 'desktop' | 'cli' | 'web' | 'code' | 'documentation'
  presentation: 'media' | 'gravity' | 'activity'
  previewMotion: boolean
  accent: string
  publishedRevision: string
  capturedSourceRevision: string
  repository: string
  upstream?: string
  action: { kind: 'link'; label: string; href: string }
  image: string
  portrait: string
  video: string
  mp4: string
  portraitVideo: string
  portraitMp4: string
  gif: string
  portraitGif: string
  background: string
}

const content = [
  [
    'portfolio',
    'Portfolio',
    ['Portfolio'],
    'Projects, motion and a living ocean.',
    'webgl',
    '/assets/previews/portfolio-poster.webp',
    '#020b17',
  ],
  [
    'miku-hyprland-setup',
    'Miku Desktop',
    ['Miku', 'Desktop'],
    'Hatsune Miku themed Arch Linux and Hyprland desktop built on Quickshell.',
    'desktop',
    '/assets/previews/miku-desktop-poster.webp',
    '#0c1019',
  ],
  [
    'cachy-os',
    'CachyOS Dotfiles',
    ['CachyOS', 'Dotfiles'],
    'Monochrome Hyprland desktop built around Caelestia Shell with switchable accents.',
    'desktop',
    '/assets/previews/cachy-os-card.svg?v=2',
    '#000000',
  ],
  [
    'MikuBoard',
    'MikuBoard',
    ['MikuBoard'],
    'Real-time RVC v2 voice conversion, hotkey soundboard, and virtual mic routing.',
    'desktop',
    '/assets/previews/mikuboard.svg?v=7',
    '#fefefe',
  ],
  [
    'hermes-workspace',
    'Hermes Workspace',
    ['Hermes', 'Workspace'],
    'Local conversations, persistent projects and explicit boundaries.',
    'web',
    '/assets/previews/hermes-workspace-card.svg?v=4',
    '#d8dad5',
  ],
  [
    'Felivet',
    'FeliVet Insight',
    ['FeliVet', 'Insight'],
    'On-device feline skin screening with YOLOv11 and clinical triage.',
    'web',
    '/assets/previews/felivet.svg',
    '#161616',
  ],
  [
    'codex-hermes-router',
    'Codex × Hermes',
    ['Codex ×', 'Hermes'],
    'Authority-aware local inference offload for Codex.',
    'cli',
    '/assets/previews/codex-hermes-card.svg?v=7',
    '#d8dad5',
  ],
  [
    'jpm-mendez',
    'GitHub Profile',
    ['GitHub', 'Profile'],
    'Documentation linking my public work.',
    'documentation',
    '/assets/previews/profile-poster.webp',
    '#08111f',
  ],
] as const

// Hover plays the full 1920x1080 recording. The still stands in as the GIF
// fallback, which only runs where neither WebM nor H.264 is available.
const mikuDesktopMotion = {
  video: withBase('/assets/previews/miku-desktop.webm'),
  mp4: withBase('/assets/previews/miku-desktop.mp4'),
  portraitVideo: withBase('/assets/previews/miku-desktop.webm'),
  portraitMp4: withBase('/assets/previews/miku-desktop.mp4'),
  gif: withBase('/assets/previews/miku-desktop-poster.webp'),
  portraitGif: withBase('/assets/previews/miku-desktop-poster.webp'),
}
const noMotion = {
  video: '',
  mp4: '',
  portraitVideo: '',
  portraitMp4: '',
  gif: '',
  portraitGif: '',
}

const catalogue: Project[] = content.map(
  ([name, title, lines, description, kind, mediaPath, background]) => {
    const repo = snapshot.repositories.find((item) => item.name === name)
    if (!repo)
      throw new Error(
        `Public catalogue entry is absent from the verified snapshot: ${name}`,
      )
    return {
      id: String(repo.id),
      fullName: repo.full_name,
      title,
      titleLines: [...lines],
      description,
      kind,
      presentation:
        name === 'portfolio'
          ? 'gravity'
          : name === 'jpm-mendez'
            ? 'activity'
            : 'media',
      previewMotion: name === 'miku-hyprland-setup',
      accent: order.find((item) => item.id === String(repo.id))!.accent,
      publishedRevision: repo.observed_head ?? '',
      capturedSourceRevision: repo.observed_head ?? '',
      repository: repo.html_url,
      action: {
        kind: 'link',
        label: 'View resource',
        href: name === 'jpm-mendez' ? 'https://github.com/jpm-mendez' : repo.html_url,
      },
      image: withBase(mediaPath),
      portrait: withBase(mediaPath),
      ...(name === 'miku-hyprland-setup' ? mikuDesktopMotion : noMotion),
      background,
    }
  },
)

export const projects: Project[] = order.map((item) => {
  const project = catalogue.find(
    (entry) => entry.id === item.id && entry.fullName === item.full_name,
  )
  if (!project)
    throw new Error(`Project order has an unknown identity: ${item.full_name}`)
  return project
})

if (
  projects.length !== snapshot.repositories.length ||
  new Set(projects.map((p) => p.id)).size !== projects.length
)
  throw new Error(
    'Every catalogue repository must have exactly one factual project and real media',
  )
