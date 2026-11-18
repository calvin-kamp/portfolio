<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'

import BaseLink from './BaseLink.vue'

import { buildModifierClasses } from '@utils/modifier-classes'

interface Props {
	variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
	size?: 'default' | 'icon' | 'lg'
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
		variant="no-decoration"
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
	--padding-x: var(--spacing-4);
	--background-color: transparent;
	--background-color-hover: var(--background-color);
	--foreground-color: var(--color-foreground);
	--foreground-color-hover: var(--foreground-color);
	--border-color: transparent;
	--border-color-hover: var(--border-color);

	@include flex($type: inline-flex, $items: center, $justify: center, $gap: var(--spacing-2));
	@include text-style("ui");

	max-width: 100%;
	min-height: var(--touch-target);
	padding-inline: var(--padding-x);
	background-color: var(--background-color);
	border: var(--border-width-base) solid var(--border-color);
	border-radius: var(--radius-pill);
	color: var(--foreground-color);
	text-align: center;
	text-decoration: none;
	transition:
		background-color var(--motion-fast) var(--ease-standard),
		border-color var(--motion-fast) var(--ease-standard),
		color var(--motion-fast) var(--ease-standard),
		translate var(--motion-fast) var(--ease-standard);

	@include breakpoint(md) {
		--padding-x: var(--spacing-6);
	}

	@include hover-focus {
		background-color: var(--background-color-hover);
		border-color: var(--border-color-hover);
		color: var(--foreground-color-hover);
	}

	// Pressed: pushed down a little. Hover never moves the button itself, disabled buttons stay still.
	&:active:not(:disabled, [aria-disabled="true"]) {
		translate: 0 2px;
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
		--border-color: var(--color-input-border);
	}

	&--icon {
		--padding-x: 0;

		min-width: var(--touch-target);
		aspect-ratio: 1;
	}

	&--lg {
		min-height: get-rem(52px);
	}
}
</style>
