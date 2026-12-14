import { type RefObject, useCallback, useLayoutEffect, useState } from 'react'

/** The directions a `ScrollArea` can scroll along. */
export type ScrollAxis = keyof typeof SCROLL_PROPERTIES

/** The scroll container properties that describe each axis. */
export const SCROLL_PROPERTIES = {
    horizontal: { client: 'clientWidth', offset: 'scrollLeft', size: 'scrollWidth' },
    vertical: { client: 'clientHeight', offset: 'scrollTop', size: 'scrollHeight' },
} as const

/** Whether there is more content than fits, per axis. */
export type ScrollableAxes = Record<ScrollAxis, boolean>

/** How long after the last scroll event the area still counts as scrolling. */
const SCROLL_IDLE_MS = 100

/** Tracks which axes overflow, and mirrors the scroll position to CSS. */
export function useScrollArea(
    ref: RefObject<HTMLElement | null>,
    axes: ScrollAxis[]
): ScrollableAxes {
    const [isScrollable, setIsScrollable] = useState<ScrollableAxes>({
        horizontal: false,
        vertical: false,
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
            const next = readScrollable(container, observedAxes)
            setIsScrollable((previous) =>
                previous.horizontal === next.horizontal && previous.vertical === next.vertical
                    ? previous
                    : next
            )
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
        const observer = new ResizeObserver(measure)
        observer.observe(container)
        observer.observe(content)
        container.addEventListener('scroll', handleScroll, { passive: true })

        return () => {
            observer.disconnect()
            container.removeEventListener('scroll', handleScroll)
            clearTimeout(idleTimer)
        }
    }, [ref, axesKey])

    return isScrollable
}

function readScrollable(container: HTMLElement, axes: ScrollAxis[]): ScrollableAxes {
    const isScrollable = { horizontal: false, vertical: false }
    for (const axis of axes) {
        const { client, size } = SCROLL_PROPERTIES[axis]
        isScrollable[axis] = container[size] > container[client]
    }
    return isScrollable
}

function writeThumbMetrics(container: HTMLElement, axes: ScrollAxis[]) {
    for (const axis of axes) {
        const { client, offset, size } = SCROLL_PROPERTIES[axis]
        const scrollRange = container[size] - container[client]
        // Negative in right-to-left text.
        const distanceFromStart = Math.abs(container[offset])
        const progress = scrollRange > 0 ? Math.min(distanceFromStart / scrollRange, 1) : 0
        container.style.setProperty(
            `--scroll-area-${axis}-ratio`,
            String(container[client] / container[size])
        )
        container.style.setProperty(`--scroll-area-${axis}-progress`, String(progress))
    }
}

/** Writes the visible box, and the padding the scrollbar overlay steps back over. */
function writeViewport(container: HTMLElement) {
    const { direction, paddingLeft, paddingRight, paddingTop } = getComputedStyle(container)
    const { style } = container
    style.setProperty('--scroll-area-viewport-width', `${String(container.clientWidth)}px`)
    style.setProperty('--scroll-area-viewport-height', `${String(container.clientHeight)}px`)
    style.setProperty('--scroll-area-padding-block-start', paddingTop)
    style.setProperty(
        '--scroll-area-padding-inline-start',
        direction === 'rtl' ? paddingRight : paddingLeft
    )
}

/** Where a sticky element writes its height; `ScrollArea`'s overlay reads it. */
const INSET_BLOCK_START = '--scroll-area-inset-block-start'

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
