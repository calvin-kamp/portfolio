<script setup lang="ts">
interface Props {
	size?: number
}

const props = withDefaults(defineProps<Props>(), {
	size: 24,
})
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 128 128"
		:width="props.size"
		:height="props.size"
	>
		<path
			fill="#35495E"
			d="M25.997 9.393l23.002.009L64.035 34.36 79.018 9.404 102 9.398 64.15 75.053z"
		></path>
		<path
			fill="#41B883"
			d="M.91 9.569l25.067-.172 38.15 65.659L101.98 9.401l25.11.026-62.966 108.06z"
		></path>
	</svg>
</template>
