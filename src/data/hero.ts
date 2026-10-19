import type { AccentColor } from '@interfaces/decoration'
import type { Component } from 'vue'

import { CheckIcon, FlameIcon, MapPinIcon } from '@lucide/vue'

export interface HeroSticker {
	i18nKey: string
	icon: Component
	color: AccentColor
	tilt: number
}

export const heroStickers: HeroSticker[] = [
	{
		i18nKey: 'location',
		icon: MapPinIcon,
		color: 'paper',
		tilt: -3,
	},
	{
		i18nKey: 'accessibility',
		icon: CheckIcon,
		color: 'sun',
		tilt: 3,
	},
	{
		i18nKey: 'hobbies',
		icon: FlameIcon,
		color: 'ginger',
		tilt: -6,
	},
]
