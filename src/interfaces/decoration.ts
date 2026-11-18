import type { Component } from 'vue'

/** Fixed accent colors of stickers, doodles and project plates. Same in light and dark mode. */
export type AccentColor = 'sun' | 'sky' | 'ginger' | 'lime' | 'paper'

export interface Doodle {
	color: AccentColor
	component: Component
}
