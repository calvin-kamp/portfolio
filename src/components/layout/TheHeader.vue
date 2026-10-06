<script setup lang="ts">
import { MenuIcon, XIcon } from '@lucide/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import TheLanguageSwitch from './TheLanguageSwitch.vue'
import TheNavigation from './TheNavigation.vue'
import TheThemeToggle from './TheThemeToggle.vue'
import { BaseButton, BaseIcon } from '@components/ui'

const openNavigation = ref<boolean>(false)

const { t } = useI18n()

function toggleNavigation(): void {
	openNavigation.value = !openNavigation.value
}
</script>

<template>
	<header
		class="header"
		:class="{ 'header--navigation-open': openNavigation }"
	>
		<div class="header__wrapper">
			<TheLanguageSwitch />

			<div class="header__controls">
				<TheThemeToggle />

				<BaseButton
					variant="ghost"
					size="icon"
					:aria-pressed="openNavigation"
					:aria-label="t('layout.header.navToggle')"
					aria-controls="navigation"
					@click="toggleNavigation()"
				>
					<BaseIcon
						:icon="openNavigation ? XIcon : MenuIcon"
						:size="20"
					/>
				</BaseButton>
			</div>
		</div>

		<TheNavigation v-show="openNavigation" />
	</header>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.header {
	position: fixed;
	inset-inline: 50%;
	top: var(--spacing-3);
	transform: translateX(-50%);
	width: 280px;
	height: var(--header-height);

	&__wrapper {
		@include flex($justify: space-between, $items: center, $gap: var(--spacing-3));

		padding: var(--spacing-2);
	}

	&__language-switch,
	&__controls {
		@include flex($gap: var(--spacing-2));
	}
}
</style>
