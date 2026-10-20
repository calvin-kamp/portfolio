export interface AboutParagraph {
	i18nKey: string
}

export interface AboutFact {
	i18nKey: string
}

export const aboutParagraphs: string[] = ['fullstack', 'accessibility']

export interface CareerStep {
	i18nKey: string
	current?: boolean
}

export const aboutFacts: AboutFact[] = [
	{
		i18nKey: 'location',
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
]

export const careerSteps: CareerStep[] = [
	{
		i18nKey: 'training',
		current: true,
	},
	{
		i18nKey: 'junior',
	},
	{
		i18nKey: 'apprenticeship',
	},
]
