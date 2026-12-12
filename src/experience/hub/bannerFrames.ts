// Canvas copies of an animated SVG image do not advance reliably, so the banner
// is pre-split into stills, one per frame of its 1.3s loop. Each is rasterised
// once, so playback only swaps textures and uploads nothing.
export const BANNER_FRAMES = 13
export const BANNER_FRAME_MS = 100

// Phones show a small card, so they get smaller stills.
export const bannerWidth = () =>
  Math.min(1280, Math.max(640, Math.min(window.innerWidth, window.innerHeight) * 2))

export async function loadBannerFrames(path: string): Promise<HTMLCanvasElement[]> {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`Banner unavailable: ${response.status}`)
  const source = await response.text()
  const width = bannerWidth()
  const stills: HTMLCanvasElement[] = []
  // One at a time, yielding between them, so loading does not stall scrolling.
  for (let frame = 0; frame < BANNER_FRAMES; frame++) {
    const at = ((frame + 0.5) * BANNER_FRAME_MS) / 1000
    const svg = source
      .replace(/<image class="fr fr(\d+)"[^>]*\/>/g, (tag, index) =>
        Number(index) === frame ? tag : '',
      )
      .replace('</style>', `.gl,.fr{animation-delay:-${at}s!important}</style>`)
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
