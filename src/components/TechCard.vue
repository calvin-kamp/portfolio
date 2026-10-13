<script setup lang="ts">
import type { Skill } from '@data/skills'

import { useI18n } from 'vue-i18n'

import { BaseCard, BaseIcon } from './ui'

const props = defineProps<Skill>()

const { t } = useI18n()
</script>

<template>
	<BaseCard
		orientation="horizontal"
		size="sm"
		class="tech-card"
	>
		<span
			class="tech-card__badge"
			:style="`--tech-color: ${props.techColor}`"
		>
			<BaseIcon
				:icon="props.icon"
				:size="28"
			/>
		</span>

		<div class="tech-card__content">
			<strong class="tech-card__name">
				{{ props.name }}
			</strong>

			<span class="tech-card__description">
				{{ t(`pages.landing.skills.items.${props.i18nKey}.description`) }}
			</span>
		</div>
	</BaseCard>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.tech-card {
	align-items: center;

	&__badge {
		@include flex($justify: center, $items: center);

		width: get-rem(48px);
		height: get-rem(48px);
		background-color: color-mix(in srgb, var(--tech-color) 15%, var(--color-background));
		border-radius: var(--radius-sm);
	}

	&__content {
		@include flex($direction: column);
	}

	&__name {
		line-height: $line-height-snug;
	}

	&__description {
		@include text-style("small");

		line-height: $line-height-snug;
		color: var(--color-muted-foreground);
	}
}
</style>
