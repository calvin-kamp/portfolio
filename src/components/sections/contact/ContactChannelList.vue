<script setup lang="ts">
import ContactChannelListItem from './ContactChannelListItem.vue'

import { contactChannels } from '@data/contact'
</script>

<template>
	<ul class="channels">
		<li
			v-for="channel in contactChannels"
			:key="channel.i18nKey"
			class="channels__item"
		>
			<ContactChannelListItem v-bind="channel" />
		</li>
	</ul>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.channels {
	@include flex($direction: column);

	border-block-start: var(--border-width-strong) solid currentcolor;

	&__item {
		border-block-end: var(--border-width-strong) solid currentcolor;
	}
}
</style>
