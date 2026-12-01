<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

import { buildModifierClasses } from '@/utils/modifier-classes'

interface Props {
	variant?: 'underlined' | 'no-decoration'
	class?: HTMLAttributes['class']
	href?: string
	routeName?: string
	hash?: string
}

const props = withDefaults(defineProps<Props>(), {
	variant: 'underlined',
	class: undefined,
	href: undefined,
	routeName: undefined,
	hash: undefined,
})

const { t } = useI18n()

const modifierClasses = computed<string[]>(() => {
	return buildModifierClasses('link', [props.variant])
})

const isExternal = computed<boolean>(() => props.href?.startsWith('http') ?? false)
</script>

<template>
	<RouterLink
		v-if="props.routeName"
		:to="{ name: props.routeName, hash: props.hash }"
		class="link"
		:class="[modifierClasses, props.class]"
	>
		<slot />
	</RouterLink>

	<a
		v-else
		:href="props.href"
		class="link"
		:class="[modifierClasses, props.class]"
		:target="isExternal ? '_blank' : undefined"
		:rel="isExternal ? 'noopener noreferrer' : undefined"
	>
		<slot />

		<span
			v-if="isExternal"
			class="sr-only"
		>
			{{ t('layout.opensInNewTab') }}
		</span>
	</a>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.link {
	@include flex($type: inline-flex, $items: center, $gap: var(--spacing-2));

	min-height: var(--touch-target);
	color: inherit;
	text-decoration: none;

	&--underlined {
		padding-inline: var(--spacing-2);
		margin-inline: calc(-1 * var(--spacing-2));
		border-radius: var(--radius-xs);
		outline-offset: 0;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: var(--text-underline-offset);
		transition: color var(--motion-fast) var(--ease-standard);

		@include hover-focus {
			color: var(--color-primary-hover);
			text-decoration-thickness: 2px;
		}
	}
}
</style>
