export interface LegalSection {
	i18nKey: string
	paragraphs: string[]
	list?: string[]
	paragraphsAfterList?: string[]
	hasAddress?: boolean
}
