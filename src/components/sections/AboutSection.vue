<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseSection } from '../ui'
import portrait from '@assets/images/portrait.jpeg'
import { aboutFacts, aboutParagraphs } from '@data/about'

const { t } = useI18n()
</script>

<template>
	<BaseSection
		id="about-me"
		class="about"
		:title="t('pages.landing.about.title')"
	>
		<div class="grid-wrap">
			<div class="about__media g-col-10 g-col-md-4">
				<img
					:src="portrait"
					:alt="t('pages.landing.about.portraitAlt')"
					width="1536"
					height="2048"
					class="about__image"
				/>
			</div>

			<div class="about__content g-col-12 g-col-md-7 g-col-md-start-6 g-col-lg-start-6">
				<p
					v-for="paragraph in aboutParagraphs"
					:key="paragraph.i18nKey"
					class="about__text"
					:class="{ 'about__text--lead': paragraph.i18nKey === 'lead' }"
				>
					{{ t(`pages.landing.about.paragraphs.${paragraph.i18nKey}`) }}
				</p>

				<dl
					class="about__facts"
					:aria-label="t('pages.landing.about.factsLabel')"
				>
					<div
						v-for="fact in aboutFacts"
						:key="fact.i18nKey"
						class="fact"
					>
						<dt class="fact__label">
							{{ t(`pages.landing.about.facts.${fact.i18nKey}.label`) }}
						</dt>

						<dd class="fact__value">
							{{ t(`pages.landing.about.facts.${fact.i18nKey}.value`) }}
						</dd>
					</div>
				</dl>
			</div>
		</div>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.about {
	&__image {
		max-width: get-rem(420px);
		border-radius: var(--radius-md);

		@include breakpoint(md) {
			max-width: none;
		}
	}

	&__content {
		@include flex($direction: column, $gap: var(--spacing-4));
	}

	&__text {
		&:not(:first-child) {
			color: var(--color-muted-foreground);
		}

		&--lead {
			font-size: var(--font-size-lead);
		}
	}

	&__facts {
		@include flex($direction: column);

		margin-block-start: var(--spacing-4);
		border-top: 1px solid var(--color-border);
	}
}

.fact {
	@include flex($direction: column, $gap: var(--spacing-2));

	padding-block: var(--spacing-4);
	border-bottom: 1px solid var(--color-border);

	@include breakpoint(md) {
		flex-direction: row;
		gap: var(--spacing-3);
	}

	&__label {
		font-family: $font-family-mono;
		font-size: var(--font-size-small);
		letter-spacing: $tracking-wide;
		color: var(--color-muted-foreground);
		text-transform: uppercase;

		@include breakpoint(md) {
			min-width: get-rem(160px);
		}
	}

	&__value {
		line-height: $line-height-snug;
		text-wrap: pretty;
	}
}
</style>
