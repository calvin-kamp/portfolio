<script setup lang="ts">
import { computed } from 'vue'

import { buildModifierClasses } from '@/utils/modifier-classes'

interface Props {
	orientation?: 'vertical' | 'horizontal'
	is?: 'article' | 'div'
	size?: 'sm' | 'default' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
	orientation: 'vertical',
	is: 'div',
	size: 'default',
})

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('card', [props.orientation, props.size])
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
	--padding: var(--spacing-6);
	--direction: column;

	@include flex($direction: var(--direction), $gap: var(--gap));

	padding: var(--padding);
	border: $border-width-base solid var(--color-border);
	border-radius: var(--radius);

	&--sm {
		--radius: var(--radius-md);
		--gap: var(--spacing-3);
		--padding: var(--spacing-3);
	}

	&--lg {
		--radius: var(--radius-xl);
		--gap: var(--spacing-6);
		--padding: var(--spacing-8);
	}

	&--horizontal {
		--direction: row;
	}
}
</style>
