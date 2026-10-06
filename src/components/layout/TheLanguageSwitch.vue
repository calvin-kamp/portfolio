<script setup lang="ts">
import type { AppLocale } from '@/i18n'

import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { setLocale, SUPPORTED_LOCALES } from '@/i18n'

const { locale, t } = useI18n()

const activeIndex = computed<number>(() => {
	return Math.max(SUPPORTED_LOCALES.indexOf(locale.value as AppLocale), 0)
})

function onChange(localeCode: AppLocale): void {
	setLocale(localeCode)
}
</script>

<template>
	<fieldset
		class="language-switch"
		:style="{ '--active-index': activeIndex }"
	>
		<legend class="visually-hidden">{{ t('layout.header.languageSwitch.legend') }}</legend>

		<label
			v-for="localeCode in SUPPORTED_LOCALES"
			:key="localeCode"
			:for="`language-${localeCode}`"
			class="language-switch__option"
		>
			<input
				:id="`language-${localeCode}`"
				type="radio"
				class="language-switch__input visually-hidden"
				name="language"
				:value="localeCode"
				:checked="localeCode === locale"
				@change="onChange(localeCode)"
			/>
			<span class="language-switch__text">
				{{ localeCode }}
				<span class="visually-hidden">{{
					t(`layout.header.languageSwitch.labels.${localeCode}`)
				}}</span>
			</span>
		</label>
	</fieldset>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.language-switch {
	@include flex($gap: var(--spacing-2));

	position: relative;
	min-inline-size: 0;
	padding: var(--spacing-1);
	background-color: var(--color-surface);
	border: 0;
	border-radius: var(--radius-pill);

	&::after {
		position: absolute;
		top: var(--spacing-1);
		left: var(--spacing-1);
		transform: translateX(calc(var(--active-index, 0) * (#{$touch-target} + var(--spacing-2))));
		width: $touch-target;
		height: $touch-target;
		background-color: var(--color-muted);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-sm);
		transition: transform $duration-fast linear;
		content: "";
	}

	&__option {
		position: relative;
		z-index: 1;
		cursor: pointer;
	}

	&__text {
		@include flex($type: inline-flex, $items: center, $justify: center);

		width: $touch-target;
		height: $touch-target;
		border-radius: var(--radius-pill);
		font-weight: $font-weight-semibold;
		color: var(--color-foreground);
		text-transform: uppercase;
		transition:
			background-color $duration-fast $ease-standard,
			color $duration-fast $ease-standard;

		@include hoverable {
			background-color: var(--color-accent);
			color: var(--color-accent-foreground);
		}
	}

	&__input:checked + &__text {
		background-color: transparent;
		color: var(--color-card-foreground);
		transition-property: color;
		cursor: default;
	}

	&__input:focus-visible + &__text {
		@include focus-ring;
	}
}
</style>
