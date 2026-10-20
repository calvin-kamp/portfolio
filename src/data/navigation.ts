import type { Component } from 'vue'

import { GitHubIcon, LinkedInIcon } from '@components/icons'

export type SectionId = 'home' | 'about-me' | 'projects' | 'tech-stack' | 'contact'

export interface NavItem {
	i18nKey: string
	routeName?: string
	hash?: string
}

export interface SocialLink {
	icon: Component
	label: string
	href: string
}

export const mainNavigation: NavItem[] = [
	{
		i18nKey: 'home',
		hash: '#body',
	},
	{
		i18nKey: 'about',
		hash: '#about-me',
	},
	{
		i18nKey: 'skills',
		hash: '#skills',
	},
	{
		i18nKey: 'projects',
		hash: '#projects',
	},
	{
		i18nKey: 'contact',
		hash: '#contact',
	},
]

export const footerSocialLinks: SocialLink[] = [
	{
		icon: GitHubIcon,
		label: 'GitHub',
		href: 'https://www.github.com/calvin-kamp',
	},
	{
		icon: LinkedInIcon,
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/calvin-kamp/',
	},
]

export const footerLegalNavigation: NavItem[] = [
	{
		i18nKey: 'imprint',
		routeName: 'legal-notice',
	},
	{
		i18nKey: 'privacyPolicy',
		routeName: 'legal-privacy',
	},
]
