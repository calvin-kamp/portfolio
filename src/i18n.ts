import { createI18n } from 'vue-i18n'

import de from './locales/de.json'

/** All languages the app supports. */
export const SUPPORTED_LOCALES = ['de', 'en'] as const

/** One of the supported language codes. */
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

/** Shape of all translation files, derived from the default language file. */
export type MessageSchema = typeof de

const DEFAULT_LOCALE: AppLocale = 'de'
const STORAGE_KEY = 'locale'

/** Returns `true` if the value is a supported language code. */
export function isAppLocale(value: unknown): value is AppLocale {
	return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/** The single i18n instance, shared by the whole app. Only the default language is bundled. */
export const i18n = createI18n<[MessageSchema], string, false>({
	legacy: false,
	locale: DEFAULT_LOCALE,
	fallbackLocale: DEFAULT_LOCALE,
	messages: { de: de },
})

/** Languages whose translation file is already loaded. */
const loadedLocales = new Set<AppLocale>([DEFAULT_LOCALE])

/** Loads the translation file of a language once and registers it in the i18n instance. */
async function loadLocaleMessages(locale: AppLocale): Promise<void> {
	if (loadedLocales.has(locale)) return

	const messages: { default: MessageSchema } = await import(`./locales/${locale}.json`)

	i18n.global.setLocaleMessage(locale, messages.default)
	loadedLocales.add(locale)
}

/** Loads the language if needed, switches to it, sets the `lang` attribute on `<html>` and saves it to localStorage. */
export async function setLocale(locale: AppLocale): Promise<void> {
	await loadLocaleMessages(locale)

	i18n.global.locale.value = locale
	document.documentElement.lang = locale
	localStorage.setItem(STORAGE_KEY, locale)
}

/** Returns the language saved in localStorage, or the default language if none is valid. */
export function getInitialLocale(): AppLocale {
	const saved = localStorage.getItem(STORAGE_KEY)

	return isAppLocale(saved) ? saved : DEFAULT_LOCALE
}
