<script setup lang="ts">
import { I18nT, useI18n } from 'vue-i18n'

import AboutCareer from './AboutCareer.vue'
import AboutFacts from './AboutFactsList.vue'
import AboutHobbies from './AboutHobbies.vue'
import { BaseSection } from '@components/ui'

import { aboutParagraphs } from '@data/about'

const { t } = useI18n()
</script>

<template>
	<BaseSection
		section-id="about-me"
		title-key="pages.landing.about.title"
		title-highlight-key="pages.landing.about.titleHighlight"
	>
		<div class="about grid-wrap">
			<div
				v-reveal
				class="about__main g-col-12 g-col-lg-7 reveal"
			>
				<p class="about__lead">
					<I18nT
						keypath="pages.landing.about.paragraphs.lead"
						scope="global"
					>
						<template #highlight>
							<strong class="about__lead--highlight">
								{{ t('pages.landing.about.leadHighlight') }}
							</strong>
						</template>
					</I18nT>
				</p>

				<p
					v-for="paragraph in aboutParagraphs"
					:key="paragraph"
					class="about__text"
				>
					{{ t(`pages.landing.about.paragraphs.${paragraph}`) }}
				</p>
			</div>

			<div
				v-reveal
				class="about__aside g-col-12 g-col-lg-5 reveal"
			>
				<div class="about__facts">
					<h3 class="about__label">
						{{ t('pages.landing.about.factsLabel') }}
					</h3>

					<AboutFacts />
				</div>

				<div class="about__career">
					<h3 class="about__label">
						{{ t('pages.landing.about.career.label') }}
					</h3>

					<AboutCareer />
				</div>

				<div class="about__hobbies">
					<h3 class="about__label">
						{{ t('pages.landing.about.hobbies.label') }}
					</h3>

					<AboutHobbies />
				</div>
			</div>
		</div>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.about {
	&__main {
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__lead {
		@include text-style("intro");

		&--highlight {
			@include font-heading-variation($wonky: true);

			padding-inline: var(--spacing-1);
			background-color: var(--color-highlight);
			border-radius: var(--radius-xs);
			font-style: italic;
			color: var(--color-ink);
			box-decoration-break: clone;
		}
	}

	&__text {
		color: var(--color-muted-foreground);
	}

	&__aside {
		@include flex($direction: column, $gap: var(--spacing-10));
	}

	&__facts,
	&__career,
	&__hobbies {
		@include flex($direction: column, $gap: var(--spacing-4));
	}

	&__label {
		@include text-style("label");

		color: var(--color-muted-foreground);
	}
}
</style>
