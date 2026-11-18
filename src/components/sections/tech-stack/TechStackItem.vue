<script setup lang="ts">
import type { Technology } from '@interfaces/tech-stack'

import { useI18n } from 'vue-i18n'

import { BaseIcon } from '@components/ui'

const props = defineProps<Technology>()

const { t } = useI18n()
</script>

<template>
	<div class="technology">
		<span
			class="technology__badge"
			:style="`--tech-color: ${props.techColor}`"
		>
			<BaseIcon
				:icon="props.icon"
				:size="36"
			/>
		</span>

		<div class="technology__text">
			<strong class="technology__name">
				{{ props.name }}
			</strong>

			<span class="technology__description">
				{{ t(`pages.landing.techStack.items.${props.i18nKey}.description`) }}
			</span>
		</div>
	</div>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.technology {
	@include flex($gap: var(--spacing-4));

	&__badge {
		@include flex($justify: center, $items: center);

		width: get-rem(56px);
		height: get-rem(56px);
		background-color: var(--color-paper);
		border: var(--border-width-strong) solid var(--color-ink);
		border-radius: var(--radius-md);
		color: var(--color-ink);
	}

	&__text {
		@include flex($direction: column);
	}

	&__name {
		@include text-style("ui");
	}

	&__description {
		@include text-style("small");

		color: var(--color-muted-foreground);
	}
}
</style>
