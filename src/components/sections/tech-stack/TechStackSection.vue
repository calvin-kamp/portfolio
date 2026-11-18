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
		<ul
			v-reveal
			class="tech-stack__list grid-wrap reveal-group"
		>
			<li
				v-for="technology in technologies"
				:key="technology.name"
				class="tech-stack__item g-col-12 g-col-md-6 g-col-lg-3"
			>
				<TechStackItem
					class="reveal-group__item"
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
@use "sass:map";
@use "sass:math";
@use "@styles/abstracts" as *;

$technology-count: 12;
$technology-rows: (
	"md": 6,
	"lg": 3,
);

.tech-stack {
	&__list {
		gap: var(--border-width-strong);
		overflow: hidden;
		background-color: var(--color-foreground);
		border: var(--border-width-strong) solid var(--color-foreground);
		border-radius: var(--radius-lg);

		@include breakpoint(md) {
			--grid-rows: #{map.get($technology-rows, "md")};

			grid-template-rows: repeat(var(--grid-rows), auto);
			grid-auto-flow: column;
		}

		@include breakpoint(lg) {
			--grid-rows: #{map.get($technology-rows, "lg")};
		}
	}

	&__item {
		padding: var(--spacing-4);
		background-color: var(--color-background);

		@include breakpoint(md) {
			padding: var(--spacing-5);
		}

		@for $index from 0 to $technology-count {
			&:nth-child(#{$index + 1}) {
				--reveal-index: #{$index};
			}
		}

		@each $breakpoint, $rows in $technology-rows {
			@include breakpoint($breakpoint) {
				@for $index from 0 to $technology-count {
					&:nth-child(#{$index + 1}) {
						--reveal-index: #{$index % $rows + math.floor(math.div($index, $rows))};
					}
				}
			}
		}
	}
}
</style>
