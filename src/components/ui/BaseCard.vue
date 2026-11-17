<script setup lang="ts">
import { computed } from 'vue'

import { buildModifierClasses } from '@/utils/modifier-classes'

interface Props {
	orientation?: 'vertical' | 'horizontal'
	is?: 'article' | 'div' | 'section'
	size?: 'sm' | 'default' | 'lg'
	layout?: 'default' | 'grid'
}

const props = withDefaults(defineProps<Props>(), {
	orientation: 'vertical',
	is: 'div',
	size: 'default',
	layout: 'default',
})

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('card', [props.orientation, props.size, props.layout])
})
</script>

<template>
	<component
		:is="props.is"
		class="card"
		:class="modifierClasses"
	>
		<slot />
	</component>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.card {
	--radius: var(--radius-lg);
	--gap: var(--spacing-4);
	--padding: var(--spacing-5) var(--spacing-3);
	--direction: column;

	@include flex($direction: var(--direction), $gap: var(--gap));

	padding: var(--padding);
	border: var(--border-width-base) solid var(--color-border);
	border-radius: var(--radius);

	@include breakpoint(md) {
		--padding: var(--spacing-8);
	}

	&--sm {
		--radius: var(--radius-md);
		--gap: var(--spacing-3);
		--padding: var(--spacing-4) var(--spacing-2);
	}

	&--lg {
		--radius: var(--radius-xl);
		--gap: var(--spacing-6);
		--padding: var(--spacing-6) var(--spacing-4);

		@include breakpoint(md) {
			--padding: var(--spacing-12) var(--spacing-10);
		}

		@include breakpoint(lg) {
			--padding: var(--spacing-16);
		}
	}

	&--horizontal {
		--direction: row;
	}

	&--grid {
		display: grid;
	}
}
</style>
