<script setup lang="ts">
import type { AboutFact } from '@interfaces/about'

import { useI18n } from 'vue-i18n'

const props = defineProps<AboutFact>()

const { t } = useI18n()
</script>

<template>
	<div class="fact">
		<dt class="fact__label">
			{{ t(`pages.landing.about.facts.${props.i18nKey}.label`) }}
		</dt>

		<dd class="fact__value">
			{{ t(`pages.landing.about.facts.${props.i18nKey}.value`) }}
		</dd>
	</div>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.fact {
	@include flex($direction: column, $items: baseline, $gap: var(--spacing-1));

	padding-block: var(--spacing-4);
	border-bottom: var(--border-width-base) solid var(--color-border);

	@include breakpoint(md) {
		flex-direction: row;
		gap: var(--spacing-3);
	}

	&__label {
		@include text-style("label");

		color: var(--color-muted-foreground);

		@include breakpoint(md) {
			min-width: get-rem(160px);
		}
	}

	&__value {
		text-wrap: pretty;
	}
}
</style>
