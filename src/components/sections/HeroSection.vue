<script setup lang="ts">
import { ArrowRightIcon, DownloadIcon } from '@lucide/vue'
import { computed, useId } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'

import { SparkDoodle } from '@components/doodles'
import { BaseButton, BaseDoodle, BaseIcon, BaseSticker } from '@components/ui'

import portrait from '@assets/images/portrait.jpeg'
import { heroStickers } from '@data/hero'

const { t, locale } = useI18n()

const getCvPath = computed<string>(() =>
	locale.value === 'de' ? '/lebenslauf_calvin-kamp.pdf' : '/cv_calvin-kamp.pdf',
)

const titleId = useId()
</script>

<template>
	<section
		id="home"
		class="hero"
		:aria-labelledby="titleId"
		tabindex="-1"
	>
		<div class="hero__wrapper grid-wrap container">
			<div class="hero__content g-col-12 g-col-lg-7">
				<div class="hero__text">
					<h1
						:id="titleId"
						class="hero__title"
					>
						<I18nT
							keypath="pages.landing.hero.title"
							scope="global"
						>
							<template #highlight>
								<em class="hero__title--highlight">
									{{ t('pages.landing.hero.titleHighlight') }}
								</em>
							</template>
						</I18nT>
					</h1>

					<p class="hero__lead">
						{{ t('pages.landing.hero.text') }}
					</p>
				</div>

				<div class="hero__actions">
					<BaseButton
						size="lg"
						route-name="home"
						hash="#projects"
					>
						{{ t('pages.landing.hero.actions.projects') }}

						<BaseIcon
							:icon="ArrowRightIcon"
							motion="right"
						/>
					</BaseButton>

					<BaseButton
						variant="ghost"
						size="lg"
						:href="getCvPath"
						download
					>
						<BaseIcon
							:icon="DownloadIcon"
							motion="down"
						/>

						{{ t('pages.landing.hero.actions.downloadCV') }}
					</BaseButton>
				</div>
			</div>

			<div class="hero__visual g-col-12 g-col-lg-5">
				<figure class="hero__media">
					<img
						:src="portrait"
						:alt="t('pages.landing.hero.portraitAlt')"
						class="hero__portrait"
					/>
				</figure>

				<BaseDoodle
					:doodle="SparkDoodle"
					color="sun"
					size="xs"
					class="hero__doodle"
					:tilt="-10"
				/>

				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="hero__leaf"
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
							stroke="var(--color-background)"
							stroke-linecap="round"
							stroke-width="8"
							d="M76 84 2 101m74 11-64 32m70-4-40 40m82-96 74 17m-74 11 64 32m-70-4 40 40"
						/>

						<g fill="var(--color-background)">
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

				<svg
					class="hero__checker-board"
					xmlns="http://www.w3.org/2000/svg"
					width="100%"
					height="100%"
					aria-hidden="true"
				>
					<defs>
						<pattern
							id="checker"
							width="32"
							height="32"
							patternUnits="userSpaceOnUse"
						>
							<path
								style="fill: var(--color-background)"
								d="M0 0h32v32H0z"
							/>
							<path
								style="fill: var(--color-foreground)"
								d="M0 0h16v16H0zM16 16h16v16H16z"
							/>
						</pattern>
					</defs>

					<rect
						width="100%"
						height="100%"
						fill="url(#checker)"
					/>
				</svg>

				<BaseSticker
					v-for="(sticker, index) in heroStickers"
					:key="sticker.i18nKey"
					:color="sticker.color"
					:tilt="sticker.tilt"
					:icon="sticker.icon"
					class="hero__sticker"
					:class="`hero__sticker--${index + 1}`"
				>
					{{ t(`pages.landing.hero.stickers.${sticker.i18nKey}`) }}
				</BaseSticker>
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.hero {
	--arch-radius: 50% 50% var(--radius-xl) var(--radius-xl) / 37.5% 37.5% var(--radius-xl)
		var(--radius-xl);

	display: grid;
	align-items: center;
	min-height: 100svh;
	padding-block: calc(var(--header-height) + var(--spacing-12)) var(--spacing-12);
	overflow: hidden;

	// Page start, once: heading, text, buttons, portrait, then the stickers pop up.
	// Pure CSS, so nothing waits for JavaScript. Without motion everything is there right away.
	@include motion-safe {
		&__title,
		&__lead,
		&__actions,
		&__media,
		&__checker-board,
		&__leaf,
		&__doodle {
			animation: hero-enter $duration-slow $ease-out both;
			animation-delay: calc(var(--enter-index) * #{$stagger-step});
		}

		&__sticker {
			animation: hero-pop $duration-base $ease-out both;
			animation-delay: calc(var(--enter-index) * #{$stagger-step});
		}

		&__title {
			--enter-index: 0;
		}

		&__lead {
			--enter-index: 1;
		}

		&__actions {
			--enter-index: 2;
		}

		// Portrait with its decoration.
		&__media,
		&__checker-board,
		&__leaf,
		&__doodle {
			--enter-index: 3;
		}

		&__sticker--1 {
			--enter-index: 4;
		}

		&__sticker--2 {
			--enter-index: 5;
		}

		&__sticker--3 {
			--enter-index: 6;
		}
	}

	&__wrapper {
		align-items: center;
		row-gap: var(--spacing-8);
		height: 100%;

		@include breakpoint(lg) {
			column-gap: var(--spacing-16);
		}
	}

	&__content {
		@include flex($direction: column, $justify: center, $gap: var(--spacing-6));
	}

	&__text {
		@include flex($direction: column, $gap: var(--spacing-3));
	}

	&__title {
		hyphens: manual;

		&--highlight {
			text-decoration: underline wavy var(--color-flair);
			text-decoration-thickness: 0.07em;
			text-underline-offset: 0.14em;
			text-decoration-skip-ink: none;
		}
	}

	&__lead {
		@include text-style("lead");

		max-width: get-rem(540px);
		color: var(--color-muted-foreground);
	}

	&__visual {
		position: relative;
		max-width: get-rem(400px);
		padding-block: var(--spacing-6) var(--spacing-8);
		padding-inline-end: var(--spacing-5);
		margin-inline: auto;

		@include breakpoint(lg) {
			max-width: get-rem(480px);
			margin-inline-end: 0;
		}
	}

	&__media {
		position: relative;
		z-index: $z-base;
		aspect-ratio: 3/4;
		overflow: hidden;
		border: $border-width-strong solid var(--color-border);
		border-radius: var(--arch-radius);
	}

	&__portrait {
		height: 100%;
		object-fit: cover;
		object-position: 50% 36%;
	}

	&__doodle {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: var(--spacing-2);
		z-index: $z-two;
		display: block;
	}

	&__leaf {
		position: absolute;
		inset-block-start: calc(-1 * var(--spacing-6));
		inset-inline-end: calc(-1 * var(--spacing-7));
		z-index: 0;
		transform: rotate(18deg);
		width: 52%;
		overflow: visible;
	}

	&__checker-board {
		position: absolute;
		inset-block-start: var(--spacing-12);
		inset-inline-start: var(--spacing-8);
		width: calc(100% - var(--spacing-8));
		height: calc(100% - var(--spacing-12));
		border: $border-width-strong solid var(--color-border);
		border-radius: var(--arch-radius);
	}

	&__sticker {
		position: absolute;
		z-index: $z-two;

		&--1 {
			inset-block-start: 30%;
			inset-inline-start: calc(-1 * var(--spacing-2));
		}

		&--2 {
			inset-block-end: 20%;
			inset-inline-end: calc(-1 * var(--spacing-1));
		}

		&--3 {
			inset-block-end: calc(-1 * var(--spacing-1));
			inset-inline-start: var(--spacing-4);
		}
	}

	&__actions {
		@include flex($wrap: wrap, $gap: var(--spacing-3));
	}
}

@keyframes hero-enter {
	from {
		translate: 0 var(--spacing-4);
		opacity: 0;
	}
}

// Ends at the sticker's own tilt.
@keyframes hero-pop {
	from {
		rotate: 0deg;
		scale: $pop-scale;
		opacity: 0;
	}
}
</style>
