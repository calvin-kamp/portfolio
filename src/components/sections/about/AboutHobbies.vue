<script setup lang="ts">
import type { AccentColor } from '@interfaces/decoration'
import type { Component } from 'vue'

import { CameraIcon, ChefHatIcon, FlameIcon, GamepadIcon } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

import { BaseSticker } from '@components/ui'

const { t } = useI18n()

interface Hobby {
	icon: Component
	name: string
	color: AccentColor
	tilt: number
}

const hobbies: Hobby[] = [
	{
		icon: FlameIcon,
		name: 'calisthenics',
		color: 'ginger',
		tilt: -3,
	},
	{
		icon: CameraIcon,
		name: 'photography',
		color: 'sky',
		tilt: 3,
	},
	{
		icon: ChefHatIcon,
		name: 'cooking',
		color: 'lime',
		tilt: -6,
	},
	{
		icon: GamepadIcon,
		name: 'gaming',
		color: 'sun',
		tilt: 5,
	},
]
</script>

<template>
	<ul class="hobbies">
		<li
			v-for="hobby in hobbies"
			:key="hobby.name"
		>
			<BaseSticker
				:icon="hobby.icon"
				:icon-size="20"
				:color="hobby.color"
				:tilt="hobby.tilt"
				class="hobbies__sticker"
			>
				{{ t(`pages.landing.about.hobbies.items.${hobby.name}`) }}
			</BaseSticker>
		</li>
	</ul>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.hobbies {
	@include flex($wrap: wrap, $gap: var(--spacing-3));

	&__sticker {
		transition: rotate var(--motion-medium) var(--ease-emphasis);

		@include hover-focus {
			rotate: 0deg;
		}
	}
}
</style>
