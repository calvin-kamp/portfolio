<script setup lang="ts">
import { useId } from 'vue'

interface Props {
	title: string
	description?: string
}

const props = defineProps<Props>()

const titleId = useId()
</script>

<template>
	<section
		class="section"
		:aria-labelledby="titleId"
	>
		<div class="section__wrapper container">
			<hgroup class="section__header">
				<h2
					:id="titleId"
					class="section__title"
				>
					{{ props.title }}
				</h2>

				<p
					v-if="props.description"
					class="section__description"
				>
					{{ props.description }}
				</p>
			</hgroup>

			<div class="section__content">
				<slot />
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.section {
	padding-block: var(--spacing-24);

	&__header {
		@include flex($direction: column, $gap: var(--spacing-3));

		margin-block-end: var(--spacing-5);
	}

	&__title {
		color: var(--color-primary);
	}

	&__description {
		font-size: var(--font-size-lead);
		line-height: $line-height-snug;
		color: var(--color-muted-foreground);
	}
}
</style>
