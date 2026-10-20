import type { LucideIcon } from '@lucide/vue'
import type { Component } from 'vue'

import { MailIcon, PhoneIcon } from '@lucide/vue'

import { GitHubIcon, LinkedInIcon } from '@components/icons'

import { toDisplayUrl } from '@utils/format'

export interface ContactChannel {
	i18nKey: 'phone' | 'email' | 'linkedin' | 'github'
	icon: Component | LucideIcon
	href: string
	value: string
}

const CONTACT_PHONE = '+4915759184502'
const CONTACT_PHONE_DISPLAY = '+49 157 59184502'
const CONTACT_EMAIL = 'calvin.kamp6696@gmail.com'
const GITHUB_URL = 'https://www.github.com/calvin-kamp'
const LINKEDIN_URL = 'https://www.linkedin.com/in/calvin-kamp/'

export const contactChannels: ContactChannel[] = [
	{
		i18nKey: 'phone',
		icon: PhoneIcon,
		href: `tel:${CONTACT_PHONE}`,
		value: CONTACT_PHONE_DISPLAY,
	},
	{
		i18nKey: 'email',
		icon: MailIcon,
		href: `mailto:${CONTACT_EMAIL}`,
		value: CONTACT_EMAIL,
	},
	{
		i18nKey: 'linkedin',
		icon: LinkedInIcon,
		href: LINKEDIN_URL,
		value: toDisplayUrl(LINKEDIN_URL),
	},
	{
		i18nKey: 'github',
		icon: GitHubIcon,
		href: GITHUB_URL,
		value: toDisplayUrl(GITHUB_URL),
	},
]
