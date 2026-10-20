<script setup lang="ts">
import type { ContactChannel } from '@data/contact'

import { useI18n } from 'vue-i18n'

import { BaseIcon, BaseLink } from '@components/ui'

const props = defineProps<ContactChannel>()

const { t } = useI18n()
</script>

<template>
	<BaseLink
		variant="no-decoration"
		:href="props.href"
		class="channel"
	>
		<BaseIcon
			:icon="props.icon"
			:size="24"
			class="channel__icon"
		/>

		<div class="channel__text">
			<small class="channel__label">
				{{ t(`pages.landing.contact.channels.${props.i18nKey}`) }}
			</small>

			<strong class="channel__value">
				{{ props.value }}
			</strong>
		</div>
	</BaseLink>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.channel {
	@include flex($wrap: wrap, $items: center, $gap: var(--spacing-2) var(--spacing-4));

	width: 100%;
	padding: var(--spacing-3) var(--spacing-2);
	transition:
		background-color $duration-fast $ease-out,
		color $duration-fast $ease-out;

	@include hoverable {
		background-color: var(--color-sun);
		color: var(--color-ink);

		.channel__icon,
		.channel__label,
		.channel__value {
			translate: var(--spacing-2) 0;
		}
	}

	&:focus-visible {
		outline-offset: calc(-1 * #{$focus-ring-width});
	}

	&__icon {
		padding: var(--spacing-2);
		overflow: visible;
		border: $border-width-strong solid currentcolor;
		border-radius: var(--radius-pill);
		box-sizing: content-box;
	}

	&__text {
		display: contents;

		@include breakpoint(sm) {
			@include flex($direction: column);

			flex: 1;
			min-width: 0;
		}
	}

	&__icon,
	&__label,
	&__value {
		transition: translate $duration-fast $ease-out;
	}

	&__label {
		@include text-style("label");

		flex: 1;
		min-width: 0;

		@include breakpoint(sm) {
			flex: none;
		}
	}

	&__value {
		@include text-style("ui-title");

		flex: 0 0 100%;
		min-width: 0;
		overflow-wrap: break-word;

		@include breakpoint(sm) {
			flex: none;
		}
	}
}
</style>
