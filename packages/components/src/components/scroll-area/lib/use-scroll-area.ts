import { type RefObject, useCallback, useLayoutEffect, useState } from 'react'

/* -------------------------------------------------------------------------------------------------
 * Use scroll area
 * -----------------------------------------------------------------------------------------------*/

/** What a `ScrollArea` renders around its content. */
export interface ScrollAreaState {
  /** Whether the content holds a tab stop, or a widget that manages its own focus. */
  hasFocusableContent: boolean
  /** Whether there is more content than fits, per axis. */
  isScrollable: Record<ScrollAxis, boolean>
}

/** Tracks overflow and focusable content; mirrors scroll position to CSS. */
export function useScrollArea(ref: RefObject<HTMLElement | null>, axes: ScrollAxis[]): ScrollAreaState {
  const [state, setState] = useState<ScrollAreaState>({
    hasFocusableContent: false,
    isScrollable: { horizontal: false, vertical: false },
  })
  const axesKey = axes.join()

  useLayoutEffect(() => {
    const container = ref.current
    const content = container?.firstElementChild
    if (!container || !content) return

    const observedAxes = axesKey.split(',') as ScrollAxis[]
    let idleTimer: ReturnType<typeof setTimeout> | undefined

    const measure = () => {
      writeViewport(container)
      writeThumbMetrics(container, observedAxes)
      const next = readState(container, content, observedAxes)
      setState((previous) => (isSameState(previous, next) ? previous : next))
    }

    const handleScroll = () => {
      writeThumbMetrics(container, observedAxes)
      container.dataset.scrolling = ''
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        delete container.dataset.scrolling
      }, SCROLL_IDLE_MS)
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(container)
    resizeObserver.observe(content)
    const mutationObserver = new MutationObserver(measure)
    mutationObserver.observe(content, { attributeFilter: FOCUS_ATTRIBUTES, attributes: true, childList: true, subtree: true })
    container.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      resizeObserver.disconnect()
      mutationObserver.disconnect()
      container.removeEventListener('scroll', handleScroll)
      clearTimeout(idleTimer)
    }
  }, [ref, axesKey])

  return state
}

/** Writes the visible box, and the padding the scrollbar overlay steps back over. */
function writeViewport(container: HTMLElement) {
  const { direction, paddingLeft, paddingRight, paddingTop } = getComputedStyle(container)
  container.style.setProperty('--scroll-area-viewport-width', `${String(container.clientWidth)}px`)
  container.style.setProperty('--scroll-area-viewport-height', `${String(container.clientHeight)}px`)
  container.style.setProperty('--scroll-area-padding-block-start', paddingTop)
  container.style.setProperty('--scroll-area-padding-inline-start', direction === 'rtl' ? paddingRight : paddingLeft)
}

function writeThumbMetrics(container: HTMLElement, axes: ScrollAxis[]) {
  for (const axis of axes) {
    const { client, offset, size } = SCROLL_PROPERTIES[axis]
    const scrollRange = container[size] - container[client]
    const distanceFromStart = Math.abs(container[offset]) // negative in right-to-left text
    const progress = scrollRange > 0 ? Math.min(distanceFromStart / scrollRange, 1) : 0
    container.style.setProperty(`--scroll-area-${axis}-ratio`, String(container[client] / container[size]))
    container.style.setProperty(`--scroll-area-${axis}-progress`, String(progress))
  }
}

function readState(container: HTMLElement, content: Element, axes: ScrollAxis[]): ScrollAreaState {
  const isScrollable = { horizontal: false, vertical: false }
  for (const axis of axes) {
    const { client, size } = SCROLL_PROPERTIES[axis]
    isScrollable[axis] = container[size] > container[client]
  }
  return { hasFocusableContent: content.querySelector(FOCUSABLE_SELECTOR) != null, isScrollable }
}

/** Elements that let keyboard users reach the content without an extra tab stop. */
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled], [type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  'iframe',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex^="-"])',
  // Composite widgets move focus among their own items.
  '[role="grid"]',
  '[role="listbox"]',
  '[role="menu"]',
  '[role="tree"]',
].join(',')

function isSameState(a: ScrollAreaState, b: ScrollAreaState) {
  return (
    a.hasFocusableContent === b.hasFocusableContent &&
    a.isScrollable.horizontal === b.isScrollable.horizontal &&
    a.isScrollable.vertical === b.isScrollable.vertical
  )
}

/** How long after the last scroll event the area still counts as scrolling. */
const SCROLL_IDLE_MS = 100

/** Attributes whose change can add or remove a tab stop. */
const FOCUS_ATTRIBUTES = ['contenteditable', 'disabled', 'href', 'tabindex']

/* -------------------------------------------------------------------------------------------------
 * Use scroll area inset
 * -----------------------------------------------------------------------------------------------*/

/** A ref that starts its scroll area's shims and scrollbar below a sticky element. */
export function useScrollAreaInset(isEnabled: boolean) {
  return useCallback(
    (element: HTMLElement | null) => {
      // Skips nodes outside the DOM, like React Aria's hidden collection.
      if (!isEnabled || !(element instanceof HTMLElement)) return
      const scrollArea = element.closest<HTMLElement>('[data-scroll-area]')
      if (!scrollArea) return

      const writeInset = () => {
        scrollArea.style.setProperty(INSET_BLOCK_START, `${String(element.offsetHeight)}px`)
      }
      writeInset()
      const observer = new ResizeObserver(writeInset)
      observer.observe(element)

      return () => {
        observer.disconnect()
        scrollArea.style.removeProperty(INSET_BLOCK_START)
      }
    },
    [isEnabled]
  )
}

/** Where a sticky element writes its height; `ScrollArea`'s overlay reads it. */
const INSET_BLOCK_START = '--scroll-area-inset-block-start'

/* -------------------------------------------------------------------------------------------------
 * Scroll properties
 * -----------------------------------------------------------------------------------------------*/

/** The directions a `ScrollArea` can scroll along. */
export type ScrollAxis = keyof typeof SCROLL_PROPERTIES

/** The scroll container properties that describe each axis. */
export const SCROLL_PROPERTIES = {
  horizontal: { client: 'clientWidth', offset: 'scrollLeft', size: 'scrollWidth' },
  vertical: { client: 'clientHeight', offset: 'scrollTop', size: 'scrollHeight' },
} as const
