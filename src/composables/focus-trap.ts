import type { Ref } from 'vue'

import { nextTick, onUnmounted, watch } from 'vue'

const FOCUSABLE_SELECTORS = [
	'a[href]',
	'button:not([disabled])',
	'input:not([disabled])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'[tabindex]:not([tabindex="-1"])',
].join(', ')

export function useFocusTrap(
	elements: Readonly<Ref<{ $el: unknown } | null>>[],
	isOpen: Ref<boolean>,
	onClose: () => void,
): void {
	let previousElement: HTMLElement | null = null

	function getFocusableElements(): HTMLElement[] {
		const focusable: HTMLElement[] = []

		for (const element of elements) {
			const root = element.value?.$el

			if (!(root instanceof HTMLElement)) continue

			if (root.matches(FOCUSABLE_SELECTORS)) {
				focusable.push(root)
			}

			focusable.push(...root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS))
		}

		return focusable
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (event.key === 'Escape') {
			onClose()

			return
		}

		if (event.key !== 'Tab') return

		const focusable = getFocusableElements()

		if (focusable.length === 0) return

		const first = focusable[0]
		const last = focusable[focusable.length - 1]

		if (first === undefined || last === undefined) return

		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault()
			last.focus()
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault()
			first.focus()
		}
	}

	watch(isOpen, async (open) => {
		if (open) {
			previousElement = document.activeElement as HTMLElement | null
			await nextTick()

			const target = getFocusableElements().find((element) => element !== previousElement)
			target?.focus()

			document.addEventListener('keydown', handleKeydown)
		} else {
			document.removeEventListener('keydown', handleKeydown)
			previousElement?.focus()
		}
	})

	onUnmounted(() => {
		document.removeEventListener('keydown', handleKeydown)
	})
}
