<script setup lang="ts">
import { MoonIcon, SunIcon } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

import { BaseButton, BaseIcon } from '@components/ui'

import { useColorTheme } from '@composables/color-theme'

const { theme, changeTheme } = useColorTheme()

const { t } = useI18n()
</script>

<template>
	<BaseButton
		variant="ghost"
		size="icon"
		class="theme-toggle"
		:aria-pressed="theme === 'dark'"
		:aria-label="t('layout.header.themeToggle')"
		@click="changeTheme()"
	>
		<!-- The wrapper stays while the icon inside is swapped, so its rotation can transition. -->
		<span class="theme-toggle__icon">
			<BaseIcon
				:icon="theme === 'dark' ? SunIcon : MoonIcon"
				:size="20"
			/>
		</span>
	</BaseButton>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

// Turns once on every change, stays still on page load.
.theme-toggle {
	&__icon {
		display: flex;

		@include motion-safe {
			transition: rotate $duration-base $ease-out;
		}
	}

	&[aria-pressed="true"] {
		@include motion-safe {
			.theme-toggle__icon {
				rotate: $spin-angle;
			}
		}
	}
}
</style>
