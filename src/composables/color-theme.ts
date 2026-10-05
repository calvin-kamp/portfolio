import { ref } from 'vue'

type Theme = 'light' | 'dark'

const KEY = 'color-theme'

/** Returns the theme saved in localStorage, or `null` if none is valid. */
function readStoredTheme(): Theme | null {
	const stored = localStorage.getItem(KEY)

	return stored === 'dark' || stored === 'light' ? stored : null
}

/** Uses the saved theme if present, otherwise the system preference. */
function resolveInitialTheme(): Theme {
	return (
		readStoredTheme() ??
		(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
	)
}

/** Current theme, shared by all callers of `useColorTheme`. */
const theme = ref<Theme>(resolveInitialTheme())

document.documentElement.classList.toggle('dark', theme.value === 'dark')

/**
 * Provides the current theme and a function to switch it.
 *
 * @returns `theme` (the current theme) and `changeTheme` (toggles between light and dark).
 */
export function useColorTheme() {
	/** Sets the theme, updates the `dark` class on `<html>` and saves it to localStorage. */
	function applyTheme(next: Theme): void {
		theme.value = next
		document.documentElement.classList.toggle('dark', next === 'dark')
		localStorage.setItem(KEY, next)
	}

	/** Switches between light and dark. */
	function changeTheme(): void {
		applyTheme(theme.value === 'dark' ? 'light' : 'dark')
	}

	return { theme, changeTheme }
}
