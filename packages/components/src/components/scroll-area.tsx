import type { ComponentProps, MouseEvent, PointerEvent, RefObject } from 'react'

import { useCallback, useRef } from 'react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { SCROLL_PROPERTIES, type ScrollAxis, useScrollArea } from '../hooks/use-scroll-area'

export interface ScrollAreaProps extends ComponentProps<'div'> {
    /** Which direction the content scrolls. */
    orientation?: 'both' | 'horizontal' | 'vertical'
    /** Fades the content out at each edge that has more content past it. */
    showShims?: boolean
}

const SHIM_EDGES = {
    horizontal: ['inline-start', 'inline-end'],
    vertical: ['block-start', 'block-end'],
} as const

const containerStyles = tv({
    base: [
        'group/scroll-area no-scrollbar [--scroll-area-bg:var(--theme-default-bg-base-raised)]',
        // Keeps focused content from scrolling under a sticky header.
        'scroll-pt-(--scroll-area-inset-block-start)',
    ],
    variants: {
        orientation: {
            both: 'overflow-auto',
            horizontal: 'overflow-x-auto overflow-y-hidden',
            vertical: 'overflow-x-hidden overflow-y-auto',
        },
    },
})

const shimStyles = tv({
    // Hidden until a scroll-driven animation shows it.
    base: [
        'absolute opacity-0',
        'bg-[linear-gradient(var(--shim-direction)_in_oklab,var(--scroll-area-bg),transparent)]',
    ],
    variants: {
        edge: {
            'block-end': 'inset-x-0 bottom-0 h-8 [--shim-direction:to_top]',
            'block-start': 'inset-x-0 top-0 h-8 [--shim-direction:to_bottom]',
            'inline-end':
                'inset-y-0 end-0 w-8 [--shim-direction:to_left] rtl:[--shim-direction:to_right]',
            'inline-start':
                'inset-y-0 start-0 w-8 [--shim-direction:to_right] rtl:[--shim-direction:to_left]',
        },
    },
})

/**
 * A scrollable region with a thin overlay scrollbar and optional edge fades.
 * Give it a height (or max height) to scroll vertically. Shims fade to
 * `--scroll-area-bg`, the raised surface by default; set it to match another.
 */
export function ScrollArea({
    children,
    className,
    orientation = 'vertical',
    ref,
    showShims = false,
    ...props
}: ScrollAreaProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const setContainer = useCallback(
        (element: HTMLDivElement | null) => {
            containerRef.current = element
            if (typeof ref === 'function') ref(element)
            else if (ref) ref.current = element
        },
        [ref]
    )

    const axes: ScrollAxis[] = orientation === 'both' ? ['vertical', 'horizontal'] : [orientation]
    const isScrollable = useScrollArea(containerRef, axes)
    const hasCorner = isScrollable.vertical && isScrollable.horizontal

    return (
        <div
            {...props}
            className={twMerge(containerStyles({ orientation }), className)}
            data-scroll-area=''
            ref={setContainer}
        >
            {/* Spans wide content, so the overlay can stick to the viewport. */}
            <div className={orientation === 'vertical' ? undefined : 'w-fit min-w-full'}>
                {/* Sticky and zero-sized: follows the viewport, takes no space. */}
                <div
                    aria-hidden
                    className='pointer-events-none sticky start-0 top-0 z-10 h-0 w-0'
                >
                    {/* Steps back over the area's padding, then below any sticky header. */}
                    <div
                        className='absolute start-[calc(-1*var(--scroll-area-padding-inline-start))]
                            top-[calc(var(--overlay-inset)-var(--scroll-area-padding-block-start))]
                            h-[calc(var(--scroll-area-viewport-height)-var(--overlay-inset))] w-(--scroll-area-viewport-width)
                            [--overlay-inset:var(--scroll-area-inset-block-start,0px)]'
                    >
                        {showShims
                            ? axes
                                  .flatMap((axis) => SHIM_EDGES[axis])
                                  .map((edge) => (
                                      <div
                                          className={shimStyles({ edge })}
                                          data-scroll-area-shim={edge}
                                          key={edge}
                                      />
                                  ))
                            : null}
                        {axes
                            .filter((axis) => isScrollable[axis])
                            .map((axis) => (
                                <Scrollbar
                                    axis={axis}
                                    containerRef={containerRef}
                                    hasCorner={hasCorner}
                                    key={axis}
                                />
                            ))}
                    </div>
                </div>
                {children}
            </div>
        </div>
    )
}
ScrollArea.displayName = 'ScrollArea'

const trackStyles = tv({
    base: [
        'absolute select-none',
        // Shows while scrolling, hovered or dragged, then fades out. Takes
        // pointer input only while shown, so clicks at rest reach the content.
        'pointer-events-none opacity-0',
        'transition-[opacity,pointer-events] transition-discrete delay-1000',
        'group-data-scrolling/scroll-area:pointer-events-auto group-data-scrolling/scroll-area:opacity-100',
        'group-data-scrolling/scroll-area:delay-0',
        'hover:pointer-events-auto hover:opacity-100 hover:delay-0',
        'active:pointer-events-auto active:opacity-100 active:delay-0',
    ],
    compoundVariants: [
        // Keeps the two bars from crossing in the corner.
        { axis: 'vertical', class: 'bottom-3', hasCorner: true },
        { axis: 'horizontal', class: 'end-3', hasCorner: true },
    ],
    variants: {
        axis: {
            horizontal: 'inset-x-0 bottom-0 h-3',
            vertical: 'inset-y-0 end-0 w-3',
        },
        hasCorner: { false: '', true: '' },
    },
})

const thumbStyles = tv({
    // The box is the hit area; the pseudo-element is the visible pill.
    base: [
        'absolute',
        'after:absolute after:rounded-full after:bg-current/30',
        'after:transition-colors hover:after:bg-current/50 active:after:bg-current/60',
    ],
    variants: {
        axis: {
            horizontal: [
                'inset-y-0 start-(--thumb-start) w-(--thumb-length)',
                'after:inset-x-0 after:inset-y-1',
                '[--thumb-length:max(2rem,calc(var(--scroll-area-horizontal-ratio)*100%))]',
                '[--thumb-start:calc(var(--scroll-area-horizontal-progress)*(100%_-_var(--thumb-length)))]',
            ],
            vertical: [
                'inset-x-0 top-(--thumb-start) h-(--thumb-length)',
                'after:inset-x-1 after:inset-y-0',
                '[--thumb-length:max(2rem,calc(var(--scroll-area-vertical-ratio)*100%))]',
                '[--thumb-start:calc(var(--scroll-area-vertical-progress)*(100%_-_var(--thumb-length)))]',
            ],
        },
    },
})

/** A track and draggable thumb along one edge of the area. */
function Scrollbar({
    axis,
    containerRef,
    hasCorner,
}: {
    axis: ScrollAxis
    containerRef: RefObject<HTMLElement | null>
    hasCorner: boolean
}) {
    const trackRef = useRef<HTMLDivElement>(null)
    const thumbRef = useRef<HTMLDivElement>(null)
    // Where the pointer holds the thumb, as a distance from the thumb's start.
    const grabOffset = useRef(0)

    const scrollThumbTo = (event: PointerEvent) => {
        const container = containerRef.current
        const track = trackRef.current
        const thumb = thumbRef.current
        if (!container || !track || !thumb) return

        const { client, offset, size } = SCROLL_PROPERTIES[axis]
        const trackBox = measure(axis, track)
        const thumbLength = measure(axis, thumb).length
        const thumbStart = trackBox.distanceTo(pointerCoordinate(axis, event)) - grabOffset.current
        const travel = Math.max(trackBox.length - thumbLength, 1)
        const progress = Math.min(Math.max(thumbStart / travel, 0), 1)
        const direction = trackBox.isReversed ? -1 : 1
        container[offset] = direction * progress * (container[size] - container[client])
    }

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        const track = trackRef.current
        const thumb = thumbRef.current
        // Touch scrolls the content natively, as it does without the bar.
        if (event.button !== 0 || event.pointerType === 'touch' || !track || !thumb) return

        const trackBox = measure(axis, track)
        const thumbBox = measure(axis, thumb)
        const isOnThumb = thumb.contains(event.target as Node)
        const pointerDistance = trackBox.distanceTo(pointerCoordinate(axis, event))
        grabOffset.current = isOnThumb
            ? pointerDistance - trackBox.distanceTo(thumbBox.start)
            : thumbBox.length / 2
        track.setPointerCapture(event.pointerId)
        scrollThumbTo(event)
    }

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) scrollThumbTo(event)
    }

    return (
        <div
            className={trackStyles({ axis, hasCorner })}
            data-scroll-area-track={axis}
            onMouseDown={keepFocus}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            ref={trackRef}
        >
            <div
                className={thumbStyles({ axis })}
                data-scroll-area-thumb={axis}
                ref={thumbRef}
            />
        </div>
    )
}
Scrollbar.displayName = 'Scrollbar'

/** Like a native scrollbar, pressing this one leaves focus in place. */
function keepFocus(event: MouseEvent) {
    event.preventDefault()
}

function measure(axis: ScrollAxis, element: HTMLElement) {
    const box = element.getBoundingClientRect()
    const isReversed = axis === 'horizontal' && getComputedStyle(element).direction === 'rtl'
    const start = axis === 'vertical' ? box.top : isReversed ? box.right : box.left

    return {
        /** Distance from this element's start edge to a viewport coordinate. */
        distanceTo(coordinate: number) {
            if (axis === 'vertical') return coordinate - box.top
            return isReversed ? box.right - coordinate : coordinate - box.left
        },
        isReversed,
        length: axis === 'vertical' ? box.height : box.width,
        /** Viewport coordinate of this element's start edge. */
        start,
    }
}

function pointerCoordinate(axis: ScrollAxis, event: PointerEvent) {
    return axis === 'vertical' ? event.clientY : event.clientX
}
