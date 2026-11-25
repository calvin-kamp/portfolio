<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'

import { TheHeader, TheFooter } from './components/layouts'
import { BaseLink } from './components/ui'

const { t } = useI18n()
</script>

<template>
	<BaseLink
		href="#main"
		variant="no-decoration"
		class="skip-link"
	>
		{{ t('layout.skipToContent') }}
	</BaseLink>

	<TheHeader />

	<main
		id="main"
		tabindex="-1"
	>
		<RouterView />
	</main>

	<TheFooter />
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.skip-link {
	@include text-style("ui-sm");

	position: fixed;
	inset-inline-start: 50%;
	top: var(--spacing-3);
	z-index: 1;
	translate: -50% 0;
	padding-inline: var(--spacing-4);
	background-color: var(--color-primary);
	border-radius: var(--radius-pill);
	box-shadow: var(--shadow-md);
	color: var(--color-primary-foreground);

	&.link:focus-visible {
		@include focus-ring;
	}

	&:not(:focus) {
		@include sr-only;
	}

	&:focus + .header {
		translate: 0 calc(var(--touch-target) + var(--spacing-2));
	}
}
</style>
