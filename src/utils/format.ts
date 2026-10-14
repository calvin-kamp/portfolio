/**
 * Shortens a URL for display so it reads like a handle.
 *
 * @param url - The full URL, e.g. `https://www.example.com/profile/`.
 * @returns The URL without `http://` or `https://`, without a leading `www.` and without one trailing slash.
 *
 * @example
 * toDisplayUrl('https://www.example.com/profile/')
 * // → 'example.com/profile'
 */
export function toDisplayUrl(url: string): string {
	return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
