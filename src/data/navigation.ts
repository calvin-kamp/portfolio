import type { Component } from 'vue'

import { GitHubIcon, LinkedInIcon } from '@components/icons'

interface NavItem {
	i18nKey: string
	routeName?: string
	hash?: string
}

interface SocialLink {
	icon: Component
	label: string
	href: string
}

export const mainNavigation: NavItem[] = [
	{
		i18nKey: 'home',
		hash: '#home',
	},
	{
		i18nKey: 'projects',
		hash: '#projects',
	},
	{
		i18nKey: 'about',
		hash: '#about-me',
	},
	{
		i18nKey: 'techStack',
		hash: '#tech-stack',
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
