/**
 * Shortens a URL for display so it reads like a handle.
 *
 * @example
 * toDisplayUrl('https://www.example.com/profile/')
 * // → 'example.com/profile'
 */
export function toDisplayUrl(url: string): string {
	return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
