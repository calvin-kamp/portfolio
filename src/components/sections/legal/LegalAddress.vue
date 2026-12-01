<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseLink } from '@components/ui'

import { legalAddress, legalContactChannels } from '@data/legal'

const { t } = useI18n()
</script>

<template>
	<address class="legal-address">
		<p class="legal-address__lines">
			<span
				v-for="line in legalAddress"
				:key="line"
				class="legal-address__line"
			>
				{{ line }}
			</span>
		</p>

		<dl class="legal-address__channels">
			<template
				v-for="channel in legalContactChannels"
				:key="channel.i18nKey"
			>
				<dt class="legal-address__label">
					{{ t(`pages.legal.contact.${channel.i18nKey}`) }}
				</dt>

				<dd>
					<BaseLink :href="channel.href">
						{{ channel.value }}
					</BaseLink>
				</dd>
			</template>
		</dl>
	</address>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.legal-address {
	@include flex($direction: column, $gap: var(--spacing-4));

	font-style: normal;

	&__line {
		display: block;
	}

	&__channels {
		display: grid;
		grid-template-columns: 1fr;

		@include breakpoint(md) {
			grid-template-columns: auto 1fr;
			align-items: center;
			column-gap: var(--spacing-4);
		}
	}

	&__label {
		@include text-style("label");

		color: var(--color-muted-foreground);
	}
}
</style>
