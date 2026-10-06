<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseLink } from '@components/ui'

import { mainNavigation } from '@data/navigation'

const { t } = useI18n()
</script>

<template>
	<nav
		id="navigation"
		class="navigation"
		:aria-label="t('layout.header.navigation.label')"
	>
		<ul class="navigation__list">
			<li
				v-for="navItem in mainNavigation"
				:key="navItem.i18nKey"
				class="navigation__item"
			>
				<BaseLink class="navigation__link"> </BaseLink>
			</li>
		</ul>
	</nav>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.navigation {
	position: fixed;
	inset-inline: 0;
	top: calc(var(--header-height) + var(--spacing-8));

	&__list {
		/**
		 */
	}

	&__item {
		/**
		 */
	}

	&__link {
		@include text-style("navigation");
	}
}
</style>
