import type { LucideIcon } from '@lucide/vue'
import type { Component } from 'vue'

import { MailIcon } from '@lucide/vue'

import { GitHubIcon, LinkedInIcon } from '@components/icons'

import { toDisplayUrl } from '@utils/format'

export interface ContactLink {
	i18nKey: string
	icon: Component | LucideIcon
	href: string
	value: string
}

export const CONTACT_EMAIL = 'calvin.kamp6696@gmail.com'

const GITHUB_URL = 'https://www.github.com/calvin-kamp'
const LINKEDIN_URL = 'https://www.linkedin.com/in/calvin-kamp/'

export const contactLinks: ContactLink[] = [
	{
		i18nKey: 'email',
		icon: MailIcon,
		href: `mailto:${CONTACT_EMAIL}`,
		value: CONTACT_EMAIL,
	},
	{
		i18nKey: 'github',
		icon: GitHubIcon,
		href: GITHUB_URL,
		value: toDisplayUrl(GITHUB_URL),
	},
	{
		i18nKey: 'linkedin',
		icon: LinkedInIcon,
		href: LINKEDIN_URL,
		value: toDisplayUrl(LINKEDIN_URL),
	},
]
