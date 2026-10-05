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
.link {
	color: inherit;
	text-decoration: underline;
	text-underline-offset: 0.15em;

	&:focus-visible {
		outline: 3px solid currentColor;
		outline-offset: 2px;
	}
}
</style>
