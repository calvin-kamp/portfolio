<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'

import BaseLink from './BaseLink.vue'

import { buildModifierClasses } from '@utils/modifier-classes'

interface Props {
	variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
	size?: 'default' | 'icon'
	type?: HTMLButtonElement['type']
	class?: HTMLAttributes['class']
	href?: string
	routeName?: string
}

const props = withDefaults(defineProps<Props>(), {
	variant: 'primary',
	size: 'default',
	type: 'button',
	class: undefined,
	href: undefined,
	routeName: undefined,
})

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('button', [props.variant, props.size])
})
</script>

<template>
	<BaseLink
		v-if="props.href || props.routeName"
		:href="props.href"
		:route-name="props.routeName"
		class="button"
		:class="[modifierClasses, props.class]"
	>
		<slot />
	</BaseLink>

	<button
		v-else
		:type="props.type"
		class="button"
		:class="[modifierClasses, props.class]"
	>
		<slot />
	</button>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.button {
	--padding-x: var(--spacing-8);
	--background-color: transparent;
	--background-color-hover: var(--background-color);
	--foreground-color: var(--color-foreground);
	--foreground-color-hover: var(--foreground-color);
	--border-color: transparent;
	--border-color-hover: var(--border-color);

	@include flex($type: inline-flex, $items: center, $justify: center, $gap: var(--spacing-2));

	max-width: 100%;
	min-height: $touch-target;
	padding-block: var(--spacing-2);
	padding-inline: var(--padding-x);
	background-color: var(--background-color);
	border: 1px solid var(--border-color);
	border-radius: var(--radius-pill);
	font-size: $font-size-body;
	font-weight: $font-weight-medium;
	line-height: $line-height-snug;
	color: var(--foreground-color);
	text-align: center;
	text-decoration: none;
	transition:
		background-color $duration-fast $ease-standard,
		border-color $duration-fast $ease-standard,
		color $duration-fast $ease-standard;

	@include hoverable {
		background-color: var(--background-color-hover);
		border-color: var(--border-color-hover);
		color: var(--foreground-color-hover);
	}

	&--primary {
		--background-color: var(--color-primary);
		--background-color-hover: var(--color-primary-hover);
		--foreground-color: var(--color-primary-foreground);
	}

	&--secondary {
		--background-color: var(--color-secondary);
		--background-color-hover: color-mix(
			in srgb,
			var(--color-secondary) 92%,
			var(--color-secondary-foreground)
		);
		--foreground-color: var(--color-secondary-foreground);

		// Without color-mix() the hover value is invalid and the surface would turn transparent.
		@supports not (color: color-mix(in srgb, currentcolor, currentcolor)) {
			--background-color-hover: var(--color-border);
		}
	}

	&--ghost {
		--background-color-hover: var(--color-accent);
		--foreground-color-hover: var(--color-accent-foreground);
	}

	&--outline {
		--background-color-hover: var(--color-accent);
		--foreground-color-hover: var(--color-accent-foreground);
		--border-color: var(--color-input);
	}

	&--icon {
		--padding-x: 0;

		min-width: $touch-target;
		aspect-ratio: 1;
	}
}
</style>
