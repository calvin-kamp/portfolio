export interface AboutParagraph {
	i18nKey: string
}

export interface AboutFact {
	i18nKey: string
}

export const aboutParagraphs: AboutParagraph[] = [
	{
		i18nKey: 'lead',
	},
	{
		i18nKey: 'fullstack',
	},
]

export const aboutFacts: AboutFact[] = [
	{
		i18nKey: 'location',
	},
	{
		i18nKey: 'focus',
	},
	{
		i18nKey: 'current',
	},
	{
		i18nKey: 'seeking',
	},
	{
		i18nKey: 'languages',
	},
	{
		i18nKey: 'hobbies',
	},
]
