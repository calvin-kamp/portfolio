import type { AccentColor } from '@interfaces/decoration'

export interface ProjectStackRow {
	i18nKey: 'frontend' | 'backend' | 'data'
	value: string
}

export type ProjectKind = 'own' | 'client' | 'training'

export type ProjectScope = 'frontend' | 'backend' | 'fullstack'

export interface Project {
	id: string
	name: string
	featured: boolean
	kind: ProjectKind
	scope: ProjectScope
	accent: AccentColor
	image?: string
	imageTablet?: string
	imageMobile?: string
	status?: 'live' | 'inDevelopment'
	stack?: ProjectStackRow[]
	tags?: string[]
	websiteUrl?: string
	/** Optional site name shown in brackets after the website link text. */
	websiteName?: string
	demoUrl?: string
	githubUrl?: string
}
