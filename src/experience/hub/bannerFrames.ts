// Canvas copies of an animated SVG image do not advance reliably, so the banner
// is pre-split into stills: one per frame of its 1.3s loop.
export const BANNER_FRAMES = 13
export const BANNER_FRAME_MS = 100

export async function loadBannerFrames(path: string): Promise<HTMLImageElement[]> {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`Banner unavailable: ${response.status}`)
  const source = await response.text()
  return Promise.all(
    Array.from({ length: BANNER_FRAMES }, async (_, frame) => {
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
        return image
      } finally {
        URL.revokeObjectURL(url)
      }
    }),
  )
}
