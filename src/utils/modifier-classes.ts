/**
 * Builds BEM modifier classes (`block--modifier`) for a base class.
 *
 * @param baseClass - The BEM block or element the modifiers belong to, e.g. `button`.
 * @param variants - The modifier names, e.g. the values of variant props.
 * @returns One `baseClass--variant` class per variant, in the given order.
 *
 * @example
 * buildModifierClasses('button', ['primary', 'icon'])
 * // → ['button--primary', 'button--icon']
 */
export function buildModifierClasses(baseClass: string, variants: string[]): string[] {
	const modifierClasses: string[] = []

	variants.forEach((variant) => modifierClasses.push(`${baseClass}--${variant}`))

	return modifierClasses
}
