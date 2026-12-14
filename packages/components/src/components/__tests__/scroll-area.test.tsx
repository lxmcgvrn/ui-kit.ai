import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { useScrollAreaInset } from '../../hooks/use-scroll-area'
import { ScrollArea } from '../scroll-area'

const INSET = '--scroll-area-inset-block-start'

// jsdom has no layout: fake a 100px viewport over taller content.
function mockLayout({ contentHeight }: { contentHeight: number }) {
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(100)
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(contentHeight)
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(24)
}

beforeEach(() => {
    vi.stubGlobal(
        'ResizeObserver',
        class {
            disconnect() {}
            observe() {}
            unobserve() {}
        }
    )
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})

function renderArea(props: Partial<React.ComponentProps<typeof ScrollArea>> = {}) {
    render(
        <ScrollArea
            aria-label='Scrollable'
            data-testid='area'
            {...props}
        >
            {props.children ?? <p>Content</p>}
        </ScrollArea>
    )
    return screen.getByTestId('area')
}

const thumbs = (area: HTMLElement) => area.querySelectorAll('[data-scroll-area-thumb]')
const shims = (area: HTMLElement) =>
    [...area.querySelectorAll('[data-scroll-area-shim]')].map((shim) =>
        shim.getAttribute('data-scroll-area-shim')
    )

it('renders a scrollbar when the content overflows', () => {
    mockLayout({ contentHeight: 1000 })
    const area = renderArea()

    expect(thumbs(area)).toHaveLength(1)
})

it('renders no scrollbar when the content fits', () => {
    mockLayout({ contentHeight: 100 })
    const area = renderArea()

    expect(thumbs(area)).toHaveLength(0)
})

it('renders shims on the edges it scrolls along', () => {
    mockLayout({ contentHeight: 1000 })

    expect(shims(renderArea({ orientation: 'both', showShims: true }))).toEqual([
        'block-start',
        'block-end',
        'inline-start',
        'inline-end',
    ])
})

it('renders no shims by default', () => {
    mockLayout({ contentHeight: 1000 })

    expect(shims(renderArea())).toEqual([])
})

it('marks the area as scrolling and writes its progress', async () => {
    mockLayout({ contentHeight: 1000 })
    const area = renderArea()

    area.scrollTop = 450
    fireEvent.scroll(area)

    expect(area).toHaveAttribute('data-scrolling')
    expect(area.style.getPropertyValue('--scroll-area-vertical-progress')).toBe('0.5')
    await waitFor(() => {
        expect(area).not.toHaveAttribute('data-scrolling')
    })
})

it('leaves focus in place when the scrollbar is pressed', () => {
    mockLayout({ contentHeight: 1000 })
    const area = renderArea()
    const track = area.querySelector('[data-scroll-area-track]')

    expect(fireEvent.mouseDown(track as Element)).toBe(false)
})

function StickyHeader({ isEnabled = true }: { isEnabled?: boolean }) {
    return <div ref={useScrollAreaInset(isEnabled)} />
}
StickyHeader.displayName = 'StickyHeader'

it('insets the overlay by the height of a sticky child', () => {
    mockLayout({ contentHeight: 1000 })
    const area = renderArea({ children: <StickyHeader /> })

    expect(area.style.getPropertyValue(INSET)).toBe('24px')
})

it('clears the inset when the sticky child goes', () => {
    mockLayout({ contentHeight: 1000 })
    const { rerender } = render(
        <ScrollArea data-testid='area'>
            <StickyHeader />
        </ScrollArea>
    )
    rerender(<ScrollArea data-testid='area'>{null}</ScrollArea>)

    expect(screen.getByTestId('area').style.getPropertyValue(INSET)).toBe('')
})

it('sets no inset for a disabled sticky child', () => {
    mockLayout({ contentHeight: 1000 })
    const area = renderArea({ children: <StickyHeader isEnabled={false} /> })

    expect(area.style.getPropertyValue(INSET)).toBe('')
})

it('keeps its ref attached across renders', () => {
    mockLayout({ contentHeight: 1000 })
    const ref = vi.fn()
    const { rerender } = render(<ScrollArea ref={ref}>Content</ScrollArea>)

    rerender(<ScrollArea ref={ref}>More content</ScrollArea>)

    expect(ref).toHaveBeenCalledOnce()
})
