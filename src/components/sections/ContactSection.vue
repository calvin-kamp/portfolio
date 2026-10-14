<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import ContactForm from '../ContactForm.vue'
import ContactLink from '../ContactLink.vue'

import { BaseSection } from '../ui'
import { contactLinks } from '@data/contact'

const { t } = useI18n()
</script>

<template>
	<BaseSection
		id="contact"
		class="contact"
		:title="t('pages.landing.contact.title')"
		:description="t('pages.landing.contact.text')"
	>
		<div class="grid-wrap">
			<div class="contact__direct g-col-12 g-col-lg-5">
				<ul class="contact__links">
					<li
						v-for="contactLink in contactLinks"
						:key="contactLink.i18nKey"
					>
						<ContactLink :contact-link="contactLink" />
					</li>
				</ul>
			</div>

			<div class="g-col-12 g-col-lg-7">
				<ContactForm />
			</div>
		</div>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.contact {
	/**
	 */
}
</style>
