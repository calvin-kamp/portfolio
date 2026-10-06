<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface Props {
	href?: string
	routeName?: string
}

const props = withDefaults(defineProps<Props>(), {
	href: undefined,
	routeName: undefined,
})
</script>

<template>
	<RouterLink
		v-if="props.routeName"
		:to="{ name: props.routeName }"
		class="link"
	>
		<slot />
	</RouterLink>

	<a
		v-else
		:href="props.href"
		class="link"
		target="_blank"
		rel="noopener noreferrer"
	>
		<slot />
	</a>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.link {
	color: inherit;
	text-decoration: underline;
	text-underline-offset: $text-underline-offset;

	&:focus-visible {
		@include focus-ring(currentcolor);
	}
}
</style>
