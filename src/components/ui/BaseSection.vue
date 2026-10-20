<script setup lang="ts">
import type { SectionId } from '@data/navigation'

import { useId } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'

interface Props {
	sectionId: SectionId
	titleKey: string
	titleHighlightKey: string
	descriptionKey?: string
}

const props = withDefaults(defineProps<Props>(), {
	descriptionKey: undefined,
})

const { t } = useI18n()

const titleId = useId()
</script>

<template>
	<section
		:id="props.sectionId"
		class="section"
		:aria-labelledby="titleId"
	>
		<div class="section__wrapper container">
			<hgroup class="section__header">
				<h2
					:id="titleId"
					class="section__title"
				>
					<I18nT
						:keypath="props.titleKey"
						scope="global"
					>
						<template #highlight>
							<em class="section__title--highlight">
								{{ t(props.titleHighlightKey) }}
							</em>
						</template>
					</I18nT>
				</h2>

				<p
					v-if="props.descriptionKey"
					class="section__description"
				>
					{{ t(props.descriptionKey) }}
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
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__description {
		@include text-style("lead");

		color: var(--color-muted-foreground);
	}

	&__wrapper {
		@include flex($direction: column, $gap: var(--spacing-12));
	}
}
</style>
