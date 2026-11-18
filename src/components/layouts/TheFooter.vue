<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseButton, BaseIcon, BaseLink } from '@components/ui'

import { footerLegalNavigation, footerSocialLinks } from '@data/navigation'

const { t } = useI18n()

const currentYear: number = new Date().getFullYear()
</script>

<template>
	<footer class="footer">
		<div class="footer__wrapper container">
			<ul
				class="footer__socials"
				:aria-label="t('layout.footer.socials.label')"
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
						<BaseIcon
							:icon="socialLink.icon"
							:size="20"
						/>

						<span class="sr-only">
							{{ socialLink.label }}
						</span>
					</BaseButton>
				</li>
			</ul>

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
						>
							{{ t(`layout.footer.legalNavigation.${navItem.i18nKey}`) }}
						</BaseLink>
					</li>
				</ul>
			</nav>

			<!-- eslint-disable vue/no-bare-strings-in-template -->
			<p class="footer__copyright">&copy; {{ currentYear }} Calvin Kamp</p>
			<!-- eslint-enable vue/no-bare-strings-in-template -->
		</div>
	</footer>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.footer {
	padding-block: var(--spacing-12);
	border-top: var(--border-width-base) solid var(--color-border);

	&__wrapper {
		@include flex($direction: column, $items: center, $gap: var(--spacing-2));

		@include breakpoint(md) {
			display: grid;
			grid-template-columns: 1fr auto 1fr;
			grid-template-areas: "copyright socials navigation";
			gap: var(--spacing-6);
		}
	}

	&__socials {
		@include flex($justify: center, $gap: var(--spacing-3));

		grid-area: socials;
	}

	&__navigation {
		justify-self: end;
		grid-area: navigation;
	}

	&__list {
		@include flex($wrap: wrap, $justify: center, $gap: 0 var(--spacing-6));
		@include text-style("small");

		@include breakpoint(md) {
			justify-content: flex-end;
		}
	}

	&__copyright {
		@include text-style("small");

		grid-area: copyright;
		text-align: center;

		@include breakpoint(md) {
			justify-self: start;
			text-align: start;
		}
	}
}
</style>
