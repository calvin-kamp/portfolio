<script setup lang="ts">
import type { Doodle } from '@interfaces/decoration'

import TechStackItem from './TechStackItem.vue'
import { TerminalDoodle } from '@components/doodles'
import { BaseSection } from '@components/ui'

import { technologies } from '@data/tech-stack'

const doodle: Doodle = {
	color: 'sky',
	component: TerminalDoodle,
}
</script>

<template>
	<BaseSection
		section-id="tech-stack"
		class="tech-stack"
		title-key="pages.landing.techStack.title"
		title-highlight-key="pages.landing.techStack.titleHighlight"
		lead-key="pages.landing.techStack.lead"
		:doodle="doodle"
	>
		<ul class="tech-stack__list grid-wrap">
			<li
				v-for="technology in technologies"
				:key="technology.name"
				class="tech-stack__item g-col-12 g-col-md-6 g-col-lg-3"
			>
				<TechStackItem
					:name="technology.name"
					:icon="technology.icon"
					:i18n-key="technology.i18nKey"
					:tech-color="technology.techColor"
				/>
			</li>
		</ul>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.tech-stack {
	&__list {
		gap: var(--border-width-strong);
		overflow: hidden;
		background-color: var(--color-foreground);
		border: var(--border-width-strong) solid var(--color-foreground);
		border-radius: var(--radius-lg);

		@include breakpoint(md) {
			--grid-rows: 6;

			grid-template-rows: repeat(var(--grid-rows), auto);
			grid-auto-flow: column;
		}

		@include breakpoint(lg) {
			--grid-rows: 3;
		}
	}

	&__item {
		padding: var(--spacing-4);
		background-color: var(--color-background);

		@include breakpoint(md) {
			padding: var(--spacing-5);
		}
	}
}
</style>
