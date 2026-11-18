import type { Directive } from 'vue'

export interface RevealOptions {
	class?: string
	once?: boolean
	rootMargin?: string
	threshold?: number
}

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

function stopObserving(el: HTMLElement): void {
	observers.get(el)?.disconnect()
	observers.delete(el)
}

/**
 * Adds a class when the element enters the viewport, e.g. to start a CSS transition.
 * Options are read once on mount.
 *
 * @example
 * <div v-reveal class="reveal">…</div>
 * <div v-reveal="{ class: 'is-visible', once: false, threshold: 0.5 }">…</div>
 */
export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
	mounted(el, { value = {} }) {
		const {
			class: className = 'is-revealed',
			once = true,
			rootMargin = '0px 0px -10% 0px',
			threshold = 0,
		} = value

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry) {
					return
				}

				el.classList.toggle(className, entry.isIntersecting)

				if (entry.isIntersecting && once) {
					stopObserving(el)
				}
			},
			{ rootMargin, threshold },
		)

		observer.observe(el)
		observers.set(el, observer)
	},

	unmounted(el) {
		stopObserving(el)
	},
}

declare module 'vue' {
	interface GlobalDirectives {
		vReveal: typeof vReveal
	}
}
