import type { Component } from 'vue'

import {
	AngularIcon,
	CssIcon,
	DjangoIcon,
	DockerIcon,
	FigmaIcon,
	GitIcon,
	HtmlIcon,
	JavaScriptIcon,
	PostgreSqlIcon,
	PythonIcon,
	TypeScriptIcon,
	VueIcon,
} from '@components/icons'

export interface Technology {
	icon: Component
	name: string
	i18nKey: string
	techColor: string
}

export const technologies: Technology[] = [
	{
		icon: HtmlIcon,
		name: 'HTML',
		i18nKey: 'html',
		techColor: '#E44D26',
	},
	{
		icon: CssIcon,
		name: 'CSS / SCSS',
		i18nKey: 'css',
		techColor: '#1572B6',
	},
	{
		icon: JavaScriptIcon,
		name: 'JavaScript',
		i18nKey: 'javascript',
		techColor: '#F0DB4F',
	},
	{
		icon: VueIcon,
		name: 'Vue.js',
		i18nKey: 'vue',
		techColor: '#41B883',
	},
	{
		icon: AngularIcon,
		name: 'Angular',
		i18nKey: 'angular',
		techColor: '#E40035',
	},
	{
		icon: TypeScriptIcon,
		name: 'TypeScript',
		i18nKey: 'typescript',
		techColor: '#007ACC',
	},
	{
		icon: PythonIcon,
		name: 'Python',
		i18nKey: 'python',
		techColor: '#306998',
	},
	{
		icon: DjangoIcon,
		name: 'Django / DRF',
		i18nKey: 'django',
		techColor: '#44B78B',
	},
	{
		icon: PostgreSqlIcon,
		name: 'PostgreSQL',
		i18nKey: 'postgresql',
		techColor: '#336791',
	},
	{
		icon: FigmaIcon,
		name: 'Figma',
		i18nKey: 'figma',
		techColor: '#A259FF',
	},
	{
		icon: GitIcon,
		name: 'Git',
		i18nKey: 'git',
		techColor: '#F34F29',
	},
	{
		icon: DockerIcon,
		name: 'Docker',
		i18nKey: 'docker',
		techColor: '#019BC6',
	},
]
