<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'
import { BaseSection } from '@components/ui'

import { projects } from '@data/projects'
</script>

<template>
	<BaseSection
		section-id="projects"
		class="projects"
		title-key="pages.landing.projects.title"
		title-highlight-key="pages.landing.projects.titleHighlight"
		lead-key="pages.landing.projects.lead"
	>
		<ul
			v-reveal
			class="projects__list grid-wrap reveal-group"
		>
			<li
				v-for="(project, index) in projects"
				:key="project.id"
				class="reveal-group__item g-col-12"
				:class="{ 'g-col-md-6': !project.featured }"
			>
				<ProjectCard
					v-bind="project"
					:reverse="project.featured && index % 2 === 1"
				/>
			</li>
		</ul>
	</BaseSection>
</template>

<style lang="scss" scoped>
@use "@styles/abstracts" as *;

.projects {
	&__list {
		gap: var(--spacing-6);
	}
}
</style>
