export function buildModifierClasses(baseClass: string, variants: string[]): string[] {
	const modifierClasses: string[] = []

	variants.forEach((variant) => modifierClasses.push(`${baseClass}--${variant}`))

	return modifierClasses
}
