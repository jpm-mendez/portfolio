export const BASE = import.meta.env.BASE_URL

export const withBase = (path: string) => `${BASE}${path.replace(/^\/+/, '')}`

export const stripBase = (pathname: string) => {
  const prefix = BASE.replace(/\/+$/, '')
  const rest =
    prefix && pathname.startsWith(prefix)
      ? pathname.slice(prefix.length)
      : pathname
  return rest || '/'
}
