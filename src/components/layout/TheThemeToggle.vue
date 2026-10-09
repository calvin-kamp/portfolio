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
		:aria-pressed="theme === 'dark'"
		:aria-label="t('layout.header.themeToggle')"
		@click="changeTheme()"
	>
		<BaseIcon
			:icon="theme === 'dark' ? SunIcon : MoonIcon"
			:size="20"
		/>
	</BaseButton>
</template>
