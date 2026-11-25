<script setup lang="ts">
import { LegalPage } from '@components/sections'

import { legalNoticeSections } from '@data/legal'
</script>

<template>
	<LegalPage
		i18n-prefix="pages.legal.notice"
		:sections="legalNoticeSections"
	/>
</template>
