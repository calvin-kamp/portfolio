<script setup lang="ts">
import { ArrowRightIcon, DownloadIcon } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { BaseButton, BaseIcon } from '../ui'

const { t, locale } = useI18n()

const getCvPath = computed<string>(() =>
	locale.value === 'de' ? '/lebenslauf_calvin-kamp.pdf' : '/cv_calvin-kamp.pdf',
)
</script>

<template>
	<section class="hero">
		<div class="hero__wrapper container">
			<small class="hero__status">
				{{ t('pages.landing.hero.status') }}
			</small>

			<div class="hero__content">
				<h1 class="hero__title">
					{{ t('pages.landing.hero.title') }}
				</h1>

				<p class="hero__text">
					{{ t('pages.landing.hero.text') }}
				</p>
			</div>

			<div class="hero__actions">
				<BaseButton
					route-name="home"
					hash="#projects"
				>
					{{ t('pages.landing.hero.actions.projects') }}

					<BaseIcon :icon="ArrowRightIcon" />
				</BaseButton>

				<BaseButton
					variant="outline"
					:href="getCvPath"
					download
				>
					<BaseIcon :icon="DownloadIcon" />

					{{ t('pages.landing.hero.actions.downloadCV') }}
				</BaseButton>
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.hero {
	&__wrapper {
		@include flex($direction: column, $justify: center, $items: center, $gap: var(--spacing-6));

		height: 100svh;
		padding-block-start: var(--spacing-12);
	}

	&__status {
		@include flex($type: inline-flex, $items: center, $gap: var(--spacing-3));

		padding: var(--spacing-2) var(--spacing-4);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		font-weight: $font-weight-medium;

		&::before {
			width: get-rem(8px);
			height: get-rem(8px);
			background-color: var(--color-primary);
			border-radius: var(--radius-pill);
			content: "";
		}
	}

	&__content {
		@include flex($direction: column, $items: center, $gap: var(--spacing-4));

		text-align: center;
	}

	&__text {
		font-size: var(--font-size-lead);
		color: var(--color-muted-foreground);
	}

	&__actions {
		@include flex($wrap: wrap, $justify: center, $gap: var(--spacing-3));
	}
}
</style>
