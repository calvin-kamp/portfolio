<script setup lang="ts">
import type { AccentColor } from '@interfaces/decoration'
import type { Project, ProjectKind } from '@interfaces/projects'

import { ArrowUpRightIcon } from '@lucide/vue'
import { computed, useId } from 'vue'
import { useI18n } from 'vue-i18n'

import { GitHubIcon } from '@components/icons'
import { BaseButton, BaseCard, BaseIcon, BaseLink, BaseSticker } from '@components/ui'

const props = defineProps<
	Project & {
		reverse?: boolean
	}
>()

const accentByKind: Record<ProjectKind, AccentColor> = {
	own: 'lime',
	client: 'sky',
	training: 'sun',
}

const { t } = useI18n()

const titleId = useId()

const accent = computed(() => accentByKind[props.kind])
</script>

<template>
	<BaseCard
		is="article"
		class="project"
		:class="[
			`project--${accent}`,
			{ 'project--featured': props.featured, 'project--reverse': props.reverse },
		]"
		:aria-labelledby="titleId"
	>
		<div class="project__inner">
			<div
				v-if="props.featured"
				class="project__media"
				:class="{ 'project__media--mobile-image': props.imageMobile }"
			>
				<picture
					v-if="props.image"
					class="project__picture"
				>
					<source
						v-if="props.image"
						media="(min-width: 80rem)"
						:srcset="props.image"
						width="1200"
						height="900"
					/>

					<source
						v-if="props.imageTablet"
						media="(min-width: 30rem)"
						:srcset="props.imageTablet"
						width="1200"
						height="900"
					/>

					<source
						v-if="props.imageMobile"
						:srcset="props.imageMobile"
						width="1200"
						height="900"
					/>

					<img
						:src="props.image"
						alt=""
						width="1600"
						height="900"
						loading="lazy"
						class="project__image"
					/>
				</picture>

				<BaseSticker
					v-else
					color="paper"
					:tilt="-3"
				>
					{{ t('pages.landing.projects.screenshotPending') }}
				</BaseSticker>
			</div>

			<div class="project__body">
				<div class="project__intro">
					<p class="project__scope">
						{{ t(`pages.landing.projects.scopes.${props.scope}`) }}
					</p>

					<div class="project__header">
						<h3
							:id="titleId"
							class="project__title"
						>
							{{ props.name }}
						</h3>

						<BaseSticker
							:color="accent"
							:tilt="-2"
						>
							{{ t(`pages.landing.projects.kinds.${props.kind}`) }}
						</BaseSticker>
					</div>

					<div class="project__text">
						<p
							v-for="paragraph in props.paragraphs"
							:key="paragraph"
						>
							{{
								t(
									`pages.landing.projects.items.${props.id}.paragraphs.${paragraph}`,
								)
							}}
						</p>
					</div>
				</div>

				<dl
					v-if="props.stack"
					class="project__stack"
				>
					<div
						v-for="row in props.stack"
						:key="row.i18nKey"
						class="project__stack-row"
					>
						<dt class="project__stack-label">
							{{ t(`pages.landing.projects.stack.${row.i18nKey}`) }}
						</dt>

						<dd class="project__stack-value">{{ row.value }}</dd>
					</div>

					<div
						v-if="props.status"
						class="project__stack-row"
					>
						<dt class="project__stack-label">
							{{ t('pages.landing.projects.statusLabel') }}
						</dt>

						<dd class="project__stack-value">
							{{ t(`pages.landing.projects.statuses.${props.status}`) }}
						</dd>
					</div>
				</dl>

				<div class="project__footer">
					<ul
						v-if="props.tags"
						class="project__tags"
					>
						<li
							v-for="tag in props.tags"
							:key="tag"
							class="project__tag"
						>
							{{ tag }}
						</li>
					</ul>

					<div
						v-if="props.featured"
						class="project__actions"
					>
						<BaseButton
							v-if="props.websiteUrl"
							:href="props.websiteUrl"
						>
							{{
								props.websiteName
									? t('pages.landing.projects.links.websiteNamed', {
											name: props.websiteName,
										})
									: t('pages.landing.projects.links.website')
							}}

							<span class="sr-only">{{ props.name }}</span>

							<BaseIcon
								:icon="ArrowUpRightIcon"
								motion="up-right"
							/>
						</BaseButton>

						<BaseButton
							v-if="props.demoUrl"
							:href="props.demoUrl"
						>
							{{ t('pages.landing.projects.links.demo') }}

							<span class="sr-only">{{ props.name }}</span>

							<BaseIcon
								:icon="ArrowUpRightIcon"
								motion="up-right"
							/>
						</BaseButton>

						<BaseButton
							v-if="props.githubUrl"
							:href="props.githubUrl"
							variant="outline"
						>
							<BaseIcon :icon="GitHubIcon" />

							{{ t('pages.landing.projects.links.code') }}

							<span class="sr-only">{{ props.name }}</span>
						</BaseButton>
					</div>

					<div
						v-else
						class="project__actions"
					>
						<BaseLink
							v-if="props.websiteUrl"
							:href="props.websiteUrl"
							class="project__link"
						>
							{{
								props.websiteName
									? t('pages.landing.projects.links.websiteNamed', {
											name: props.websiteName,
										})
									: t('pages.landing.projects.links.website')
							}}

							<span class="sr-only">{{ props.name }}</span>

							<BaseIcon
								:icon="ArrowUpRightIcon"
								motion="up-right"
							/>
						</BaseLink>

						<BaseLink
							v-if="props.demoUrl"
							:href="props.demoUrl"
							class="project__link"
						>
							{{ t('pages.landing.projects.links.demo') }}

							<span class="sr-only">{{ props.name }}</span>

							<BaseIcon
								:icon="ArrowUpRightIcon"
								motion="up-right"
							/>
						</BaseLink>

						<BaseLink
							v-if="props.githubUrl"
							:href="props.githubUrl"
							class="project__link"
						>
							<BaseIcon :icon="GitHubIcon" />

							{{ t('pages.landing.projects.links.code') }}

							<span class="sr-only">{{ props.name }}</span>
						</BaseLink>
					</div>
				</div>
			</div>
		</div>
	</BaseCard>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.project {
	--accent: var(--color-paper);

	height: 100%;
	background-color: var(--color-card);
	color: var(--color-card-foreground);

	&--sun {
		--accent: var(--color-sun);
	}

	&--sky {
		--accent: var(--color-sky);
	}

	&--lime {
		--accent: var(--color-lime);
	}

	&--featured &__inner {
		@include breakpoint(lg) {
			flex-direction: row;
			align-items: center;
			gap: var(--spacing-10);
		}
	}

	&--reverse &__inner {
		@include breakpoint(lg) {
			flex-direction: row-reverse;
		}
	}

	&--featured &__title {
		@include text-style("h3");
	}

	&__inner {
		@include flex($direction: column, $gap: var(--spacing-6));

		flex: 1;
	}

	&__media {
		@include flex($items: center, $justify: center);

		flex: none;
		aspect-ratio: 16/9;
		overflow: hidden;
		background-color: var(--accent);
		border: var(--border-width-strong) solid var(--color-ink);
		border-radius: var(--radius-md);

		@include breakpoint(lg) {
			width: 50%;
			max-height: get-rem(320px);
		}

		&--mobile-image {
			aspect-ratio: 9/16;

			@include breakpoint(sm) {
				aspect-ratio: 16/9;
			}
		}
	}

	&__picture {
		width: 100%;
		height: 100%;
	}

	&__image {
		height: 100%;
		transition: scale var(--motion-medium) var(--ease-emphasis);
		object-fit: cover;
		object-position: top;
	}

	&__body {
		@include flex($direction: column, $gap: var(--spacing-4));

		flex: 1;
		min-width: 0;
	}

	&__intro {
		@include flex($direction: column, $gap: var(--spacing-2));
	}

	&__scope {
		@include text-style("label");

		color: var(--color-muted-foreground);
	}

	&__header {
		@include flex(
			$wrap: wrap,
			$items: center,
			$justify: space-between,
			$gap: var(--spacing-2) var(--spacing-3)
		);
	}

	&__title {
		@include text-style("h4");
	}

	&__text {
		@include flex($direction: column, $gap: var(--spacing-2));

		color: var(--color-muted-foreground);
	}

	&__stack {
		border-top: var(--border-width-strong) solid var(--color-border);
	}

	&__stack-row {
		@include flex($direction: column, $items: baseline, $gap: var(--spacing-1));

		padding-block: var(--spacing-2);
		border-bottom: var(--border-width-base) solid var(--color-border);

		@include breakpoint(md) {
			flex-direction: row;
			gap: var(--spacing-3);
		}
	}

	&__stack-label {
		@include text-style("label");

		color: var(--color-muted-foreground);

		@include breakpoint(md) {
			flex: none;
			min-width: get-rem(112px);
		}
	}

	&__stack-value {
		text-wrap: pretty;
	}

	&__tags {
		@include flex($wrap: wrap, $gap: var(--spacing-2));
	}

	&__tag {
		@include text-style("mono");

		padding: var(--spacing-1) var(--spacing-3);
		border: var(--border-width-base) solid var(--color-border);
		border-radius: var(--radius-pill);
	}

	&__footer {
		@include flex($direction: column, $items: flex-start, $gap: var(--spacing-4));

		margin-block-start: auto;
	}

	&__actions {
		@include flex($wrap: wrap, $items: center, $gap: var(--spacing-3));
	}

	&__link {
		@include text-style("ui");
	}
}

.project__media {
	@include hover-focus {
		.project__image {
			scale: 1.02;
		}
	}
}
</style>
