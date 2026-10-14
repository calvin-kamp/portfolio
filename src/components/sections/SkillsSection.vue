<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import TechCard from '../TechCard.vue'

import { BaseSection } from '../ui'
import { skills } from '@data/skills'

const { t } = useI18n()
</script>

<template>
	<BaseSection
		id="skills"
		class="skills"
		:title="t('pages.landing.skills.title')"
		:description="t('pages.landing.skills.description')"
	>
		<ul class="skills__list grid-wrap">
			<li
				v-for="skill in skills"
				:key="skill.name"
				class="g-col-12 g-col-md-6 g-col-lg-3"
			>
				<TechCard
					:name="skill.name"
					:icon="skill.icon"
					:i18n-key="skill.i18nKey"
					:tech-color="skill.techColor"
				/>
			</li>
		</ul>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.skills {
	&__list {
		gap: var(--spacing-3);

		@include breakpoint(md) {
			--grid-rows: 6;

			grid-template-rows: repeat(var(--grid-rows), auto);
			grid-auto-flow: column;
		}

		@include breakpoint(lg) {
			--grid-rows: 3;
		}
	}
}
</style>
