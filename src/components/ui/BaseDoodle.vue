<script lang="ts" setup>
import type { AccentColor } from '@interfaces/decoration'
import type { Component, HTMLAttributes } from 'vue'

import { computed } from 'vue'

import { buildModifierClasses } from '@/utils/modifier-classes'

interface Props {
	doodle: Component
	size?: 'xs' | 'sm' | 'default'
	color: AccentColor
	tilt?: number
	class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
	size: 'default',
	tilt: 0,
	class: undefined,
})

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('doodle', [props.size, props.color])
})
</script>

<template>
	<component
		:is="props.doodle"
		class="doodle"
		:class="[modifierClasses, props.class]"
		:style="{ '--tilt': `${props.tilt}deg` }"
		aria-hidden="true"
	/>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.doodle {
	--fill-color: var(--color-ink);
	--doodle-size: 5rem;

	transform: rotate(var(--tilt));
	display: none;
	flex: none;
	width: var(--doodle-size);
	height: var(--doodle-size);
	overflow: visible;
	fill: var(--fill-color);
	stroke: var(--color-ink);
	stroke-width: 3;
	stroke-linecap: round;
	stroke-linejoin: round;

	@include breakpoint(md) {
		display: block;
	}

	&--xs {
		--doodle-size: 3rem;
	}

	&--sm {
		--doodle-size: 4rem;
	}

	&--sun {
		--fill-color: var(--color-sun);
	}

	&--sky {
		--fill-color: var(--color-sky);
	}

	&--ginger {
		--fill-color: var(--color-ginger);
	}

	&--lime {
		--fill-color: var(--color-lime);
	}

	&--paper {
		--fill-color: var(--color-paper);
	}
}
</style>
