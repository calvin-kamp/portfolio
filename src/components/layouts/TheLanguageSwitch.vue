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
		<legend class="sr-only">{{ t('layout.header.languageSwitch.legend') }}</legend>

		<label
			v-for="localeCode in SUPPORTED_LOCALES"
			:key="localeCode"
			:for="`language-${localeCode}`"
			class="language-switch__option"
		>
			<input
				:id="`language-${localeCode}`"
				type="radio"
				class="language-switch__input sr-only"
				name="language"
				:value="localeCode"
				:checked="localeCode === locale"
				@change="onChange(localeCode)"
			/>
			<span class="language-switch__text">
				{{ localeCode }}
				<span class="sr-only">{{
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

		// Position of the active language. Only the slide between them is motion.
		translate: calc(var(--active-index, 0) * (var(--touch-target) + var(--spacing-2))) 0;
		width: var(--touch-target);
		height: var(--touch-target);
		background-color: var(--color-muted);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-sm);
		transition: translate var(--motion-fast) var(--ease-emphasis);
		content: "";
	}

	&__option {
		position: relative;
		z-index: 1;
		cursor: pointer;
	}

	&__text {
		@include flex($type: inline-flex, $items: center, $justify: center);
		@include text-style("label");

		width: var(--touch-target);
		height: var(--touch-target);
		border-radius: var(--radius-pill);
		color: var(--color-foreground);
		transition:
			background-color var(--motion-fast) var(--ease-standard),
			color var(--motion-fast) var(--ease-standard);

		@include hover-focus {
			background-color: var(--color-accent);
			color: var(--color-accent-foreground);
		}
	}

	// Focus sits on the hidden radio, so it gets the hover colors here.
	&__input:focus-visible + &__text {
		background-color: var(--color-accent);
		color: var(--color-accent-foreground);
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
