<script setup lang="ts">
import { MenuIcon, XIcon } from '@lucide/vue'
import { onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import TheLanguageSwitch from './TheLanguageSwitch.vue'
import TheNavigation from './TheNavigation.vue'
import TheThemeToggle from './TheThemeToggle.vue'
import { BaseButton, BaseIcon } from '@components/ui'

import { useFocusTrap } from '@composables/focus-trap'

const showNavigation = ref<boolean>(false)

const menuButton = useTemplateRef<InstanceType<typeof BaseButton>>('menuButton')
const navigation = useTemplateRef<InstanceType<typeof TheNavigation>>('navigation')

const { t } = useI18n()

function toggleNavigation(): void {
	showNavigation.value = !showNavigation.value
}

function closeNavigation(): void {
	showNavigation.value = false
}

function setPageInert(isInert: boolean): void {
	for (const element of document.querySelectorAll('main, footer')) {
		element.toggleAttribute('inert', isInert)
	}
}

useFocusTrap([menuButton, navigation], showNavigation, closeNavigation)

watch(showNavigation, (isOpen) => {
	document.documentElement.classList.toggle('is-scroll-locked', isOpen)
	setPageInert(isOpen)
})

onBeforeUnmount(() => {
	document.documentElement.classList.remove('is-scroll-locked')
	setPageInert(false)
})
</script>

<template>
	<header class="header">
		<div class="header__wrapper">
			<TheLanguageSwitch />

			<div class="header__controls">
				<TheThemeToggle />

				<BaseButton
					ref="menuButton"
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
			ref="navigation"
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
	z-index: 1;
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
		animation: header-enter var(--motion-slow) var(--ease-emphasis) both;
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

@keyframes header-enter {
	from {
		translate: 0 calc(-1 * var(--spacing-4));
		opacity: 0;
	}
}
</style>
