<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { careerSteps } from '@data/about'

const { t } = useI18n()
</script>

<template>
	<ol
		v-reveal
		class="career"
	>
		<li
			v-for="(careerStep, index) in careerSteps"
			:key="careerStep.i18nKey"
			class="career__step"
			:class="{ 'career__step--current': careerStep.current }"
			:style="{ '--step-index': index }"
		>
			<span class="career__date">
				{{ t(`pages.landing.about.career.items.${careerStep.i18nKey}.date`) }}
			</span>

			<strong class="career__title">
				{{ t(`pages.landing.about.career.items.${careerStep.i18nKey}.title`) }}
			</strong>

			<p class="career__description">
				{{ t(`pages.landing.about.career.items.${careerStep.i18nKey}.description`) }}
			</p>
		</li>
	</ol>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.career {
	@include flex($direction: column, $gap: var(--spacing-6));

	position: relative;
	padding-inline-start: var(--spacing-8);

	&::before {
		position: absolute;
		inset-block: var(--spacing-2);
		inset-inline-start: var(--spacing-2);
		transform-origin: top;
		scale: 1 0;
		width: var(--border-width-strong);
		background-color: currentcolor;
		transition: scale var(--motion-slow) var(--ease-emphasis) var(--motion-medium);
		content: "";
	}

	&.is-revealed::before {
		scale: none;
	}

	&.is-revealed .career__step {
		translate: none;
		opacity: 1;
	}

	&__step {
		@include flex($direction: column, $gap: var(--spacing-1));

		position: relative;
		translate: 0 var(--spacing-2);
		opacity: 0;
		transition:
			opacity var(--motion-slow) var(--ease-emphasis),
			translate var(--motion-slow) var(--ease-emphasis);
		transition-delay: calc(var(--motion-medium) + var(--step-index) * var(--motion-stagger));

		&::before {
			position: absolute;
			inset-block-start: var(--spacing-1);
			inset-inline-start: calc(-1 * var(--spacing-8) + var(--border-width-base));
			width: get-rem(16px);
			height: get-rem(16px);
			background: var(--color-foreground);
			border: var(--border-width-strong) solid var(--color-background);
			border-radius: var(--radius-pill);
			content: "";
		}

		&--current {
			&::before {
				background: var(--color-sun);
				border-color: var(--color-foreground);
			}
		}
	}

	&__date {
		@include text-style("label");
	}

	&__title {
		@include text-style("ui-title");
	}

	&__description {
		@include text-style("small");

		color: var(--color-muted-foreground);
	}
}
</style>
