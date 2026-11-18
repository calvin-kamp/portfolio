import type { AboutFact } from '@interfaces/about'

interface CareerStep {
	i18nKey: string
	current?: boolean
}

export const aboutParagraphs: string[] = ['fullstack', 'accessibility']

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
