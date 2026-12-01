import type { Project } from '@interfaces/projects'

import nibbleDailyOverviewMobile from '@assets/images/projects/nibble-daily-overview-320.png'
import nibbleDailyOverviewTablet from '@assets/images/projects/nibble-daily-overview-768.png'
import nibbleDashboard from '@assets/images/projects/nibble-dashboard-1440.png'

export const projects: Project[] = [
	{
		id: 'nibble',
		name: 'Nibble',
		featured: true,
		kind: 'own',
		scope: 'fullstack',
		paragraphs: ['intro', 'work'],
		image: nibbleDashboard,
		imageTablet: nibbleDailyOverviewTablet,
		imageMobile: nibbleDailyOverviewMobile,
		status: 'live',
		stack: [
			{
				i18nKey: 'frontend',
				value: 'Vue, TypeScript, Tailwind',
			},
			{
				i18nKey: 'backend',
				value: 'Django REST Framework',
			},
			{
				i18nKey: 'data',
				value: 'PostgreSQL, Open Food Facts',
			},
		],
		websiteUrl: 'https://nibble-tracking.de',
		githubUrl: 'https://github.com/calvin-kamp/nibble',
	},
	{
		id: 'holtzbrinck',
		name: 'Holtzbrinck Buchverlage',
		featured: false,
		kind: 'client',
		scope: 'frontend',
		paragraphs: ['intro', 'work'],
		tags: ['Astro', 'SCSS', 'JS', 'Drupal', 'MJML'],
		websiteUrl: 'https://www.rowohlt.de',
		websiteName: 'Rowohlt',
	},
	{
		id: 'coderr',
		name: 'Coderr',
		featured: false,
		kind: 'training',
		scope: 'backend',
		paragraphs: ['intro', 'work'],
		tags: ['Python', 'Django REST Framework'],
		demoUrl: 'https://coderr.calvin-kamp.de',
		githubUrl: 'https://www.github.com/calvin-kamp/coderr-backend',
	},
	{
		id: 'zwiesel',
		name: 'Zwiesel Fortessa Group',
		featured: false,
		kind: 'client',
		scope: 'frontend',
		paragraphs: ['intro', 'work'],
		tags: ['Astro', 'SCSS', 'JS', 'i18n'],
		websiteUrl: 'https://www.zwiesel-fortessa-group.com',
	},
	{
		id: 'centroderm',
		name: 'Centroderm',
		featured: false,
		kind: 'client',
		scope: 'frontend',
		paragraphs: ['intro', 'work'],
		tags: ['Nuxt 3', 'Storyblok', 'SCSS', 'JS'],
		websiteUrl: 'https://www.centroderm.de',
	},
]
