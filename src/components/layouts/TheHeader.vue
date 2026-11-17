<script setup lang="ts">
import { MenuIcon, XIcon } from '@lucide/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import TheLanguageSwitch from './TheLanguageSwitch.vue'
import TheNavigation from './TheNavigation.vue'
import TheThemeToggle from './TheThemeToggle.vue'
import { BaseButton, BaseIcon } from '@components/ui'

const showNavigation = ref<boolean>(false)

const { t } = useI18n()

function toggleNavigation(): void {
	showNavigation.value = !showNavigation.value
}

function closeNavigation(): void {
	showNavigation.value = false
}
</script>

<template>
	<header class="header">
		<div class="header__wrapper">
			<TheLanguageSwitch />

			<div class="header__controls">
				<TheThemeToggle />

				<BaseButton
					variant="ghost"
					size="icon"
					:aria-expanded="showNavigation"
					:aria-label="t('layout.header.navToggle')"
					aria-controls="navigation"
					@click="toggleNavigation()"
				>
					<BaseIcon
						:icon="showNavigation ? XIcon : MenuIcon"
						:size="20"
					/>
				</BaseButton>
			</div>
		</div>

		<TheNavigation
			:open="showNavigation"
			@navigate="closeNavigation()"
		/>
	</header>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.header {
	position: fixed;
	inset-inline: 0;
	top: var(--spacing-3);
	z-index: $z-header;
	pointer-events: none;

	&__wrapper {
		@include flex($justify: space-between, $items: center, $gap: var(--spacing-3));

		position: relative;
		z-index: 1;
		width: get-rem(280px);
		max-width: 100%;
		min-height: var(--header-height);
		padding: var(--spacing-1) var(--spacing-2);
		margin-inline: auto;
		border: var(--border-width-base) solid var(--color-border);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-md);
		pointer-events: auto;

		&::before {
			position: absolute;
			inset: 0;
			z-index: -1;
			background-color: var(--color-card);
			border-radius: inherit;
			opacity: 0.8;
			content: "";
		}
	}

	&__controls {
		@include flex($items: center, $gap: var(--spacing-2));
	}
}
</style>
