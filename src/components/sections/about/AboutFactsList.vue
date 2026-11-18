<script setup lang="ts">
import AboutFactsListItem from './AboutFactsListItem.vue'

import { aboutFacts } from '@data/about'
</script>

<template>
	<dl class="facts">
		<AboutFactsListItem
			v-for="fact in aboutFacts"
			:key="fact.i18nKey"
			:i18n-key="fact.i18nKey"
		/>
	</dl>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.facts {
	@include flex($direction: column, $gap: var(--spacing-3));

	border-top: var(--border-width-strong) solid var(--color-border);
}
</style>
