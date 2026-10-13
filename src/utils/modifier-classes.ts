/**
 * Builds BEM modifier classes (`block--modifier`) for a base class.
 *
 * @param baseClass - The BEM block or element the modifiers belong to, e.g. `button`.
 * @param variants - The modifier names, e.g. the values of variant props. `'default'` is skipped.
 * @returns One `baseClass--variant` class per variant except `'default'`, in the given order.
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
