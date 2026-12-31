// Canvas copies of an animated SVG image do not advance reliably, so animated
// SVG banners are pre-split into stills across their loop. Each is rasterised
// once, so playback only swaps textures and uploads nothing.
export interface BannerConfig {
  frames: number
  frameMs: number
  prepareSvg: (source: string, frame: number, atSeconds: number) => string
}

const MIKUBOARD_CONFIG: BannerConfig = {
  frames: 13,
  frameMs: 100,
  prepareSvg: (source, frame, at) =>
    source
      .replace(/<image class="fr fr(\d+)"[^>]*\/>/g, (tag, index) =>
        Number(index) === frame ? tag : '',
      )
      .replace('</style>', `.gl,.fr{animation-delay:-${at}s!important}</style>`),
}

const CACHY_OS_CONFIG: BannerConfig = {
  frames: 20,
  frameMs: 200,
  prepareSvg: (source, _frame, at) =>
    source.replace(
      '</style>',
      `.nod{animation-delay:-${at}s!important;animation-play-state:paused!important}</style>`,
    ),
}

export function getBannerConfig(path: string): BannerConfig | null {
  if (path.includes('mikuboard.svg')) return MIKUBOARD_CONFIG
  if (path.includes('cachy-os-card.svg')) return CACHY_OS_CONFIG
  return null
}

// Phones show a small card, so they get smaller stills.
export const bannerWidth = () =>
  Math.min(1280, Math.max(640, Math.min(window.innerWidth, window.innerHeight) * 2))

export async function loadBannerFrames(
  path: string,
  config: BannerConfig,
): Promise<HTMLCanvasElement[]> {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`Banner unavailable: ${response.status}`)
  const source = await response.text()
  const width = bannerWidth()
  const stills: HTMLCanvasElement[] = []
  // One at a time, yielding between them, so loading does not stall scrolling.
  for (let frame = 0; frame < config.frames; frame++) {
    const at = ((frame + 0.5) * config.frameMs) / 1000
    const svg = config.prepareSvg(source, frame, at)
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    try {
      const image = new Image()
      image.src = url
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = Math.round((width * 9) / 16)
      canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
      stills.push(canvas)
    } finally {
      URL.revokeObjectURL(url)
    }
    await new Promise((resolve) => setTimeout(resolve, 30))
  }
  return stills
}
