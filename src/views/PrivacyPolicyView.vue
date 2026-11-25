<script setup lang="ts">
import { LegalPage } from '@components/sections'

import { privacyPolicySections } from '@data/legal'
</script>

<template>
	<LegalPage
		i18n-prefix="pages.legal.privacy"
		:sections="privacyPolicySections"
	/>
</template>
