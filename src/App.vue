<script setup lang="ts">
import { RouterView } from 'vue-router'

import { TheHeader, TheFooter } from './components/layout'
</script>

<template>
	<TheHeader />

	<main id="main">
		<RouterView />
	</main>

	<TheFooter />
</template>
