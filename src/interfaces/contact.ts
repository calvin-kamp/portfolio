import type { LucideIcon } from '@lucide/vue'
import type { Component } from 'vue'

export interface ContactChannel {
	i18nKey: 'phone' | 'email' | 'linkedin' | 'github'
	icon: Component | LucideIcon
	href: string
	value: string
}
