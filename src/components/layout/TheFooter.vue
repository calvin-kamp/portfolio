<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BaseIcon, BaseLink } from '@components/ui'

import { footerLegalNavigation } from '@data/navigation'

const { t } = useI18n()

const currentYear: number = new Date().getFullYear()
</script>

<template>
	<footer class="footer">
		<div class="footer__wrapper">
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
							{{ navItem.i18nKey }}
						</BaseLink>
					</li>
				</ul>
			</nav>
		</div>
	</footer>
</template>
