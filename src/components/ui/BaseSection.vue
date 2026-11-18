<script setup lang="ts">
import type { Doodle } from '@interfaces/decoration'

import { useId } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'

import BaseDoodle from './BaseDoodle.vue'

type SectionId = 'home' | 'about-me' | 'projects' | 'tech-stack' | 'contact'

interface Props {
	sectionId: SectionId
	titleKey: string
	titleHighlightKey: string
	leadKey?: string
	doodle?: Doodle
}

const props = withDefaults(defineProps<Props>(), {
	leadKey: undefined,
	doodle: undefined,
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
			<hgroup
				v-reveal
				class="section__header reveal"
				:class="{ 'section__header--has-doodle': props.doodle }"
			>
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
					v-if="props.leadKey"
					class="section__lead"
				>
					{{ t(props.leadKey) }}
				</p>

				<BaseDoodle
					v-if="props.doodle"
					:doodle="props.doodle.component"
					:color="props.doodle.color"
					class="section__doodle"
				/>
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
	padding-block: var(--section-padding-y);

	&__header {
		@include flex($direction: column, $gap: var(--spacing-5));

		position: relative;

		&--has-doodle {
			@include breakpoint(md) {
				padding-inline-end: var(--spacing-28);
			}
		}
	}

	&__lead {
		@include text-style("lead");

		color: var(--color-muted-foreground);
	}

	&__doodle {
		position: absolute;
		inset-block-start: calc(-1 * var(--spacing-4));
		inset-inline-end: 0;
	}

	&__wrapper {
		@include flex($direction: column, $gap: var(--spacing-12));
	}
}
</style>
