<script setup lang="ts">
import { ArrowRightIcon } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

import { BaseIcon, BaseLink } from '@components/ui'

import { mainNavigation } from '@data/navigation'

interface Props {
	open: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
	navigate: []
}>()

const { t } = useI18n()
</script>

<template>
	<nav
		id="navigation"
		class="navigation"
		:class="{ 'navigation--open': props.open }"
		:aria-label="t('layout.header.navigation.label')"
	>
		<ul class="navigation__list container">
			<li
				v-for="navItem in mainNavigation"
				:key="navItem.i18nKey"
				class="navigation__item"
			>
				<BaseLink
					variant="no-decoration"
					class="navigation__link"
					route-name="home"
					:hash="navItem.hash"
					@click="emit('navigate')"
				>
					{{ t(`layout.header.navigation.${navItem.i18nKey}`) }}

					<BaseIcon
						:icon="ArrowRightIcon"
						:size="20"
						motion="right"
					/>
				</BaseLink>
			</li>
		</ul>
	</nav>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.navigation {
	position: fixed;
	inset: 0;
	z-index: 0;
	padding-block-start: calc(var(--spacing-3) + var(--header-height) + var(--spacing-12));
	opacity: 0;
	backdrop-filter: blur(4px);
	transition:
		opacity var(--motion-fast) var(--ease-standard),
		visibility 0s linear var(--motion-fast);
	pointer-events: auto;

	// Closed: not focusable, hidden from screen readers, no clicks. Delayed so the fade-out is visible.
	visibility: hidden;

	&::before {
		position: absolute;
		inset: 0;
		z-index: -1;
		background-color: var(--color-background);
		opacity: 0.8;
		content: "";
	}

	&--open {
		opacity: 1;
		transition-delay: 0s;
		visibility: visible;
	}

	// Scrolls itself on short screens, so the overlay always covers the full screen.
	&__list {
		// Slides down into place while the overlay fades in. Under reduced motion it simply appears.
		translate: 0 calc(-1 * var(--spacing-4));
		max-height: 100%;
		overflow-y: auto;
		transition: translate var(--motion-fast) var(--ease-emphasis);
	}

	&--open &__list {
		translate: none;
	}

	&__item {
		border-bottom: var(--border-width-base) solid var(--color-border);
	}

	&__link {
		@include text-style("navigation");

		justify-content: space-between;
		width: 100%;
		padding-block: var(--spacing-4);
	}
}
</style>
