<script setup lang="ts">
import type { LegalSection } from '@interfaces/legal'

import { useId } from 'vue'
import { useI18n } from 'vue-i18n'

import LegalAddress from './LegalAddress.vue'

interface Props {
	i18nPrefix: 'pages.legal.notice' | 'pages.legal.privacy'
	sections: LegalSection[]
}

const props = defineProps<Props>()

const { t } = useI18n()

const titleId = useId()
</script>

<template>
	<article
		class="legal container"
		:aria-labelledby="titleId"
	>
		<div class="legal__header">
			<h1
				:id="titleId"
				class="legal__title"
			>
				{{ t(`${props.i18nPrefix}.title`) }}
			</h1>

			<p class="legal__lead">
				{{ t(`${props.i18nPrefix}.lead`) }}
			</p>
		</div>

		<section
			v-for="section in props.sections"
			:key="section.i18nKey"
			class="legal__section"
			:aria-labelledby="`${titleId}-${section.i18nKey}`"
		>
			<h2
				:id="`${titleId}-${section.i18nKey}`"
				class="legal__section-title"
			>
				{{ t(`${props.i18nPrefix}.sections.${section.i18nKey}.title`) }}
			</h2>

			<p
				v-for="paragraph in section.paragraphs"
				:key="paragraph"
			>
				{{ t(`${props.i18nPrefix}.sections.${section.i18nKey}.paragraphs.${paragraph}`) }}
			</p>

			<LegalAddress v-if="section.hasAddress" />

			<ul
				v-if="section.list"
				class="legal__list"
			>
				<li
					v-for="item in section.list"
					:key="item"
				>
					{{ t(`${props.i18nPrefix}.sections.${section.i18nKey}.list.${item}`) }}
				</li>
			</ul>

			<p
				v-for="paragraph in section.paragraphsAfterList"
				:key="paragraph"
			>
				{{ t(`${props.i18nPrefix}.sections.${section.i18nKey}.paragraphs.${paragraph}`) }}
			</p>
		</section>
	</article>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.legal {
	@include flex($direction: column, $gap: var(--spacing-12));

	padding-block: calc(var(--header-height) + var(--spacing-12)) var(--section-padding-y);

	&__header {
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__lead {
		@include text-style("lead");

		color: var(--color-muted-foreground);
	}

	&__section {
		@include flex($direction: column, $gap: var(--spacing-4));
	}

	&__section-title {
		@include text-style("h3");
	}

	&__list {
		@include flex($direction: column, $gap: var(--spacing-1));

		padding-inline-start: var(--spacing-6);
		list-style: disc;
	}
}
</style>
