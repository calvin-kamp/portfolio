import type { RouteLocationNormalized } from 'vue-router'

import { watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@views/HomeView.vue'

import { i18n } from '@/i18n'

declare module 'vue-router' {
	interface RouteMeta {
		title: string
		description: string
	}
}

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
			meta: { title: 'meta.home.title', description: 'meta.home.description' },
		},
		{
			path: '/impressum',
			name: 'legal-notice',
			component: () => import('@views/LegalNoticeView.vue'),
			meta: { title: 'meta.legalNotice.title', description: 'meta.legalNotice.description' },
		},
		{
			path: '/datenschutz',
			name: 'legal-privacy',
			component: () => import('@views/PrivacyPolicyView.vue'),
			meta: {
				title: 'meta.legalPrivacy.title',
				description: 'meta.legalPrivacy.description',
			},
		},
	],
	scrollBehavior(to, from, savedPosition) {
		if (to.hash) {
			return {
				el: to.hash,
				behavior: 'smooth',
				top: 72,
			}
		}

		if (savedPosition) {
			return savedPosition
		}

		return { top: 0 }
	},
})

function applyRouteMeta(route: RouteLocationNormalized): void {
	const { t } = i18n.global

	document.title = t(route.meta.title)
	document
		.querySelector('meta[name="description"]')
		?.setAttribute('content', t(route.meta.description))
}

router.afterEach(applyRouteMeta)

router.isReady().then(() => {
	watch(i18n.global.locale, () => applyRouteMeta(router.currentRoute.value))
})

export default router
