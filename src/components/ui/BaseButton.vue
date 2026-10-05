<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'
import { buildModifierClasses } from '@utils/modifier-classes'
import BaseLink from './BaseLink.vue'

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
@use '@styles/abstracts' as *;

.button {
	--padding-x: var(--spacing-8);

	@include flex($type: inline-flex, $items: center, $justify: center, $gap: var(--spacing-2));
	height: get-rem(44px);
	padding-inline: var(--spacing-x);

	&--primary {
	}

	&--ghost {
	}

	&--outline {
	}

	&--icon {
		--padding-x: 0;

		aspect-ratio: 1;
	}
}
</style>
