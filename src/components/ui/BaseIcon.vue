<script lang="ts" setup>
import type { LucideIcon } from '@lucide/vue'
import type { Component, HTMLAttributes } from 'vue'

import { computed } from 'vue'

import { buildModifierClasses } from '@/utils/modifier-classes'

interface Props {
	icon: Component | LucideIcon
	size?: number
	/**
	 * Direction the icon moves in when the surrounding button or link is hovered or focused.
	 * Only for icons with a direction: `right` goes on, `up-right` opens an external page,
	 * `down` downloads or jumps down the page. Brand and other icons stay still.
	 */
	motion?: 'right' | 'up-right' | 'down'
	class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
	size: 16,
	motion: undefined,
	class: undefined,
})

const modifierClasses = computed<string[]>(() => {
	return props.motion ? buildModifierClasses('icon', [`motion-${props.motion}`]) : []
})
</script>

<template>
	<component
		:is="props.icon"
		:size="props.size"
		class="icon"
		:class="[modifierClasses, props.class]"
		aria-hidden="true"
	/>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.icon {
	flex-shrink: 0;

	&--motion-right,
	&--motion-up-right,
	&--motion-down {
		@include motion-safe {
			transition: translate $duration-fast $ease-out;
		}
	}
}

// The movement hangs on the button or link around the icon.
:is(.button, .link) {
	@include hover-focus {
		@include motion-safe {
			.icon--motion-right {
				translate: var(--spacing-1) 0;
			}

			.icon--motion-up-right {
				translate: var(--spacing-1) calc(-1 * var(--spacing-1));
			}

			.icon--motion-down {
				translate: 0 var(--spacing-1);
			}
		}
	}
}
</style>
