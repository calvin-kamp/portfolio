<script setup lang="ts">
import { RouterView } from 'vue-router'

import { TheHeader, TheFooter } from './components/layouts'
</script>

<template>
	<TheHeader />

	<main id="main">
		<RouterView />
	</main>

	<TheFooter />
</template>
