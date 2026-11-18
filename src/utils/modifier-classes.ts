/**
 * Builds BEM modifier classes (`block--modifier`). `'default'` is skipped.
 *
 * @example
 * buildModifierClasses('button', ['primary', 'default', 'icon'])
 * // → ['button--primary', 'button--icon']
 */
export function buildModifierClasses(baseClass: string, variants: string[]): string[] {
	return variants
		.filter((variant) => variant !== 'default')
		.map((variant) => `${baseClass}--${variant}`)
}
