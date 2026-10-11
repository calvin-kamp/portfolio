<script setup lang="ts">
interface Props {
	eyebrow?: string
	title: string
	description?: string
}

const props = defineProps<Props>()
</script>

<template>
	<section class="section">
		<div class="container">
			<header class="section__header">
				<strong
					v-if="props.eyebrow"
					class="section__eyebrow"
				>
					{{ props.eyebrow }}
				</strong>

				<h2 class="section__title">
					{{ props.title }}
				</h2>

				<p
					v-if="props.description"
					class="section__description"
				>
					{{ props.description }}
				</p>
			</header>

			<div class="section__content">
				<slot />
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
.section {
	padding-block: var(--spacing-24);

	&__header {
	}

	&__eyebrow {
		font-size: var(--font-size-lg);
		font-weight: $font-weight-medium;
		line-height: $line-height-snug;
		color: var(--color-primary);
	}

	&__title {
	}

	&__description {
	}

	&__content {
	}
}
</style>
