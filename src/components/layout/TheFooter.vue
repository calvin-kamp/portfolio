<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseButton, BaseLink } from '@components/ui'

import { footerLegalNavigation, footerSocialLinks } from '@data/navigation'

const { t } = useI18n()

const currentYear: number = new Date().getFullYear()
</script>

<template>
	<footer class="footer">
		<div class="footer__wrapper container">
			<!-- eslint-disable vue/no-bare-strings-in-template -->
			<ul
				class="footer__socials"
				aria-label="Social Media"
			>
				<li
					v-for="socialLink in footerSocialLinks"
					:key="socialLink.href"
				>
					<BaseButton
						:href="socialLink.href"
						variant="outline"
						size="icon"
					>
						<component
							:is="socialLink.icon"
							:size="20"
						/>

						<span class="sr-only">
							{{ socialLink.label }}
						</span>
					</BaseButton>
				</li>
			</ul>
			<!-- eslint-enable vue/no-bare-strings-in-template -->

			<nav
				class="footer__navigation"
				:aria-label="t('layout.footer.legalNavigation.label')"
			>
				<ul class="footer__list">
					<li
						v-for="navItem in footerLegalNavigation"
						:key="navItem.i18nKey"
						class="footer__item"
					>
						<BaseLink
							:route-name="navItem.routeName"
							class="footer__link"
							variant="standalone"
						>
							{{ t(`layout.footer.legalNavigation.${navItem.i18nKey}`) }}
						</BaseLink>
					</li>
				</ul>
			</nav>

			<!-- eslint-disable vue/no-bare-strings-in-template -->
			<p class="footer__copyright">
				&copy; {{ currentYear }} Calvin Kamp
			</p>
			<!-- eslint-enable vue/no-bare-strings-in-template -->
		</div>
	</footer>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.footer {
	padding-block: var(--spacing-12);
	border-top: 1px solid var(--color-border);

	&__wrapper {
		@include flex($direction: column, $items: center, $gap: var(--spacing-6));
	}

	&__socials {
		@include flex($justify: center, $gap: var(--spacing-3));
	}

	&__list {
		text-align: center;
	}

	&__copyright {
		font-size: var(--font-size-small);
		text-align: center;
	}
}
</style>
