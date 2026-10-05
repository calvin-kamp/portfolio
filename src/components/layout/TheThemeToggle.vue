<script setup lang="ts">
import { BaseButton, BaseIcon } from '@components/ui'
import { useColorTheme } from '@composables/color-theme'
import { MoonIcon, SunIcon } from '@lucide/vue'

const { theme, changeTheme } = useColorTheme()
</script>

<template>
	<BaseButton
		variant="ghost"
		size="icon"
		:aria-pressed="theme === 'dark'"
		aria-label="Dark theme"
		@click="changeTheme()"
	>
		<BaseIcon
			:icon="theme === 'dark' ? SunIcon : MoonIcon"
			:size="20"
		/>
	</BaseButton>
</template>

<style lang="scss" scoped></style>
