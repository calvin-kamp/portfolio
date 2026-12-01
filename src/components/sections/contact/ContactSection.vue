<script setup lang="ts">
import { useId } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'

import ContactChannelList from './ContactChannelList.vue'
import ContactForm from './ContactForm.vue'
import { PlantDoodle } from '@components/doodles'
import { BaseCard, BaseDoodle } from '@components/ui'

const { t } = useI18n()

const titleId = useId()
</script>

<template>
	<section
		id="contact"
		class="contact container"
		:aria-labelledby="titleId"
	>
		<BaseCard
			v-reveal
			size="lg"
			layout="grid"
			class="contact__wrapper grid-wrap reveal"
		>
			<div class="contact__content g-col-12 g-col-lg-7">
				<hgroup class="contact__header">
					<h2
						:id="titleId"
						class="contact__title"
					>
						<I18nT
							keypath="pages.landing.contact.title"
							scope="global"
						>
							<template #highlight>
								<em class="contact__title--highlight">
									{{ t('pages.landing.contact.titleHighlight') }}
								</em>
							</template>
						</I18nT>
					</h2>

					<p class="contact__lead">
						{{ t('pages.landing.contact.lead') }}
					</p>
				</hgroup>

				<ContactChannelList />
			</div>

			<div class="g-col-12 g-col-lg-5">
				<ContactForm />
			</div>

			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="contact__leaf"
				viewBox="0 0 200 200"
				aria-hidden="true"
			>
				<g fill="var(--color-leaf)">
					<path
						d="M100 194C44 170 6 122 12 74c5-36 40-62 72-48 10 5 15 14 16 24 1-10 6-19 16-24 32-14 67 12 72 48 6 48-32 96-88 120"
					/>

					<path
						fill="none"
						stroke="var(--color-leaf-dark)"
						stroke-linecap="round"
						stroke-width="6"
						d="M100 52c0-18 4-32 12-46"
					/>

					<path
						fill="none"
						stroke="var(--color-leaf-dark)"
						stroke-linecap="round"
						stroke-width="3"
						d="M100 54v134"
						opacity=".55"
					/>

					<path
						stroke="var(--color-deep)"
						stroke-linecap="round"
						stroke-width="8"
						d="M76 84 2 101m74 11-64 32m70-4-40 40m82-96 74 17m-74 11 64 32m-70-4 40 40"
					/>

					<g fill="var(--color-deep)">
						<ellipse
							cx="72"
							cy="62"
							rx="4.5"
							ry="9"
							transform="rotate(-28 72 62)"
						/>

						<ellipse
							cx="128"
							cy="62"
							rx="4.5"
							ry="9"
							transform="rotate(28 128 62)"
						/>
					</g>
				</g>
			</svg>

			<BaseDoodle
				color="ginger"
				:doodle="PlantDoodle"
				:tilt="6"
				size="sm"
				class="contact__doodle"
			/>
		</BaseCard>
	</section>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.contact {
	padding-block: var(--section-padding-y);

	&__wrapper {
		position: relative;
		column-gap: 0;
		overflow: hidden;
		background-color: var(--color-deep);
		color: var(--color-deep-foreground);
		isolation: isolate;

		@include breakpoint(md) {
			row-gap: var(--spacing-12);
		}

		@include breakpoint(lg) {
			column-gap: var(--spacing-16);
		}
	}

	&__content {
		--color-ring: var(--color-deep-foreground);

		@include flex($direction: column, $gap: var(--spacing-8));
	}

	&__header {
		@include flex($direction: column, $gap: var(--spacing-5));
	}

	&__title {
		&--highlight {
			color: var(--color-highlight);
		}
	}

	&__lead {
		@include text-style("lead");
	}

	&__leaf {
		position: absolute;
		inset-block-start: calc(-4 * var(--spacing-4));
		inset-inline-end: calc(-5 * var(--spacing-4));
		z-index: -1;
		transform: rotate(28deg);
		width: get-rem(208px);

		@include breakpoint(md) {
			inset-block-start: calc(-7 * var(--spacing-4));
			inset-inline-end: calc(-7 * var(--spacing-4));
			width: get-rem(352px);
		}
	}

	&__doodle {
		position: absolute;
		inset-block-end: var(--spacing-2);
		inset-inline-end: var(--spacing-5);
		z-index: 1;
	}
}
</style>
