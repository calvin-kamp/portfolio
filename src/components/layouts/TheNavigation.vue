<script setup lang="ts">
import { ArrowRightIcon } from '@lucide/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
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

const currentHash = ref<string>()

function updateCurrentHash(): void {
	const isAtEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
	let current: string | undefined

	for (const navItem of mainNavigation) {
		const section = navItem.hash ? document.querySelector(navItem.hash) : null

		if (section && (isAtEnd || section.getBoundingClientRect().top <= window.innerHeight / 2)) {
			current = navItem.hash
		}
	}

	currentHash.value = current
}

onMounted(() => {
	window.addEventListener('scroll', updateCurrentHash, { passive: true })
	window.addEventListener('resize', updateCurrentHash, { passive: true })
	updateCurrentHash()
})

onBeforeUnmount(() => {
	window.removeEventListener('scroll', updateCurrentHash)
	window.removeEventListener('resize', updateCurrentHash)
})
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
				v-for="(navItem, index) in mainNavigation"
				:key="navItem.i18nKey"
				class="navigation__item"
				:style="{ '--item-index': index }"
			>
				<BaseLink
					variant="no-decoration"
					class="navigation__link"
					route-name="home"
					:hash="navItem.hash"
					:aria-current="navItem.hash === currentHash ? 'location' : undefined"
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
		opacity var(--motion-medium) var(--ease-standard),
		visibility 0s linear var(--motion-medium);
	pointer-events: auto;

	// Closed: not focusable, hidden from screen readers, no clicks. Delayed so the fade-out is visible.
	visibility: hidden;

	&.navigation--open .navigation__item {
		animation: navigation-item var(--motion-medium) var(--ease-emphasis) both;
		animation-delay: calc((var(--item-index) + 1) * 0.5 * var(--motion-stagger));
	}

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
		transition: translate var(--motion-medium) var(--ease-emphasis);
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

@keyframes navigation-item {
	from {
		translate: 0 var(--spacing-2);
		opacity: 0;
	}
}
</style>
