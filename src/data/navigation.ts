export interface NavItem {
	i18nKey: string
	routeName?: string
	hash?: string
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

export const footerLegalNavigation: NavItem[] = [
	{
		i18nKey: 'imprint',
		routeName: 'legal-notice',
	},
	{
		i18nKey: 'privacy-policy',
		routeName: 'legal-privacy',
	},
]
