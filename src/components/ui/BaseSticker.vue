<script setup lang="ts">
import type { Component, HTMLAttributes } from 'vue'

import { computed } from 'vue'

import BaseIcon from './BaseIcon.vue'

import { buildModifierClasses } from '@utils/modifier-classes'

interface Props {
	icon?: Component
	iconSize?: number
	color: 'sun' | 'sky' | 'ginger' | 'lime' | 'paper'
	tilt?: number
	class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
	icon: undefined,
	iconSize: 16,
	tilt: 0,
	class: undefined,
})

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('sticker', [props.color])
})
</script>

<template>
	<span
		class="sticker"
		:class="[modifierClasses, props.class]"
		:style="{ '--tilt': `${props.tilt}deg` }"
	>
		<BaseIcon
			v-if="props.icon"
			:icon="props.icon"
			:size="props.iconSize"
		/>

		<slot />
	</span>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.sticker {
	--sticker-background: var(--color-card);

	@include flex($items: center, $gap: var(--spacing-2));
	@include text-style("ui-sm");

	// Own property instead of transform, so scale and rotate can be animated on their own.
	rotate: var(--tilt);
	padding-block: var(--spacing-2);
	padding-inline: var(--spacing-4);
	background-color: var(--sticker-background);
	border: var(--border-width-strong) solid var(--color-ink);
	border-radius: var(--radius-pill);
	color: var(--color-ink);

	&--sun {
		--sticker-background: var(--color-sun);
	}

	&--sky {
		--sticker-background: var(--color-sky);
	}

	&--ginger {
		--sticker-background: var(--color-ginger);
	}

	&--lime {
		--sticker-background: var(--color-lime);
	}

	&--paper {
		--sticker-background: var(--color-paper);
	}
}
</style>
