/** Antepone https:// cuando la URL no trae protocolo. */
export function externalUrl(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}
