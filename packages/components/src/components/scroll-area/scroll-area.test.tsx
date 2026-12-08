import { render, screen, waitFor } from '@testing-library/react'
import { Profiler } from 'react'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { useScrollAreaInset } from './lib/use-scroll-area'
import { ScrollArea } from './scroll-area'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const areaSize = { height: 100, width: 200 }

function findThumb(area: HTMLElement) {
  return area.querySelector<HTMLElement>('[data-scroll-area-thumb]')
}

function getThumb(area: HTMLElement) {
  const thumb = findThumb(area)
  if (!thumb) throw new Error('The area has no thumb')
  return thumb
}

function renderArea(content: React.ReactNode = tallContent, style: React.CSSProperties = areaSize) {
  render(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={style}
    >
      {content}
    </ScrollArea>
  )
  return screen.getByTestId('area')
}

const tallContent = <div style={{ height: 1000 }}>Tall content</div>

test('dragging the thumb scrolls the content', async () => {
  const area = renderArea()
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })
  // Off the bar: the pointer stays captured, and the bar would block the drop.
  const dropTarget = document.createElement('div')
  const { bottom, left } = area.getBoundingClientRect()
  Object.assign(dropTarget.style, {
    height: '4px',
    left: `${String(left + 20)}px`,
    position: 'fixed',
    top: `${String(bottom - 10)}px`,
    width: '4px',
  })
  document.body.append(dropTarget)

  await userEvent.dragAndDrop(getThumb(area), dropTarget)

  expect(area.scrollTop).toBeGreaterThan(0)
  dropTarget.remove()
})

test('scrolling to the end moves the thumb to the end of its track', async () => {
  const area = renderArea()
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })
  const thumb = getThumb(area)
  const trackEnd = (thumb.parentElement ?? thumb).getBoundingClientRect().bottom

  area.scrollTop = area.scrollHeight

  await waitFor(() => {
    expect(thumb.getBoundingClientRect().bottom).toBeCloseTo(trackEnd, 0)
  })
})

test('pressing the bottom of the track in a padded area scrolls towards the end', async () => {
  const area = renderArea(tallContent, { ...areaSize, padding: 16 })
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })

  await userEvent.click(area, { position: { x: areaSize.width - 4, y: areaSize.height - 4 } })

  expect(area.scrollTop).toBeGreaterThan(0)
})

test('pressing the scrollbar leaves focus where it was', async () => {
  render(<Button>Outside</Button>)
  const area = renderArea()
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })
  const button = screen.getByRole('button', { name: 'Outside' })
  button.focus()

  await userEvent.click(getThumb(area))

  expect(button).toHaveFocus()
})

test('arrow keys scroll a focused area that has no focusable content', async () => {
  const area = renderArea()

  await userEvent.tab()
  expect(area).toHaveFocus()
  await userEvent.keyboard('{ArrowDown}')

  await waitFor(() => {
    expect(area.scrollTop).toBeGreaterThan(0)
  })
})

test('an area that has focusable content adds no tab stop', async () => {
  const area = renderArea(
    <div style={{ height: 1000 }}>
      <Button>Inside</Button>
    </div>
  )
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })

  await userEvent.tab()

  expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus()
  expect(area).not.toHaveAttribute('tabindex')
})

test('an area holding a listbox adds no tab stop', async () => {
  const area = renderArea(
    <div
      aria-label='Options'
      role='listbox'
      style={{ height: 1000 }}
    />
  )
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })

  expect(area).not.toHaveAttribute('tabindex')
})

test('an area revealed from a collapsed panel shows its scrollbar', async () => {
  render(
    <div
      data-testid='panel'
      hidden
    >
      <ScrollArea
        aria-label='Scrollable'
        data-testid='area'
        style={areaSize}
      >
        {tallContent}
      </ScrollArea>
    </div>
  )
  await sleep(50)

  screen.getByTestId('panel').hidden = false

  await waitFor(() => {
    expect(findThumb(screen.getByTestId('area'))).not.toBeNull()
  })
})

test('text in an area that scrolls both ways wraps instead of scrolling sideways', async () => {
  render(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      orientation='both'
      style={areaSize}
    >
      <p>{'A sentence long enough to wrap. '.repeat(10)}</p>
    </ScrollArea>
  )
  const area = screen.getByTestId('area')

  await waitFor(() => {
    expect(area.scrollHeight).toBeGreaterThan(area.clientHeight)
  })
  expect(area.scrollWidth).toBe(area.clientWidth)
})

test('an area whose content fits renders no scrollbar thumb', async () => {
  const area = renderArea(<div>Short content</div>)
  await sleep(50)

  expect(findThumb(area)).toBeNull()
})

test('scrolling does not render the area again', async () => {
  const onRender = vi.fn()
  render(
    <Profiler
      id='scroll-area'
      onRender={onRender}
    >
      <ScrollArea
        aria-label='Scrollable'
        data-testid='area'
        style={areaSize}
      >
        {tallContent}
      </ScrollArea>
    </Profiler>
  )
  const area = screen.getByTestId('area')
  await waitFor(() => {
    expect(findThumb(area)).not.toBeNull()
  })
  await sleep(50)
  const rendersBeforeScroll = onRender.mock.calls.length

  area.scrollTop = 200
  await waitFor(() => {
    expect(area).toHaveAttribute('data-scrolling')
  })

  expect(onRender).toHaveBeenCalledTimes(rendersBeforeScroll)
})

function StickyHeader({ height, isEnabled = true }: { height: number; isEnabled?: boolean }) {
  return (
    <div
      ref={useScrollAreaInset(isEnabled)}
      style={{ height }}
    />
  )
}
StickyHeader.displayName = 'StickyHeader'

const INSET = '--scroll-area-inset-block-start'

test('a sticky child sets the inset to its height', () => {
  const area = renderArea(<StickyHeader height={24} />)

  expect(area.style.getPropertyValue(INSET)).toBe('24px')
})

test('the inset follows the sticky child when it resizes', async () => {
  const { rerender } = render(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={areaSize}
    >
      <StickyHeader height={24} />
    </ScrollArea>
  )
  rerender(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={areaSize}
    >
      <StickyHeader height={40} />
    </ScrollArea>
  )
  const area = screen.getByTestId('area')

  await expect.poll(() => area.style.getPropertyValue(INSET)).toBe('40px')
})

test('removing the sticky child clears the inset', () => {
  const { rerender } = render(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={areaSize}
    >
      <StickyHeader height={24} />
    </ScrollArea>
  )
  rerender(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={areaSize}
    >
      {null}
    </ScrollArea>
  )

  expect(screen.getByTestId('area').style.getPropertyValue(INSET)).toBe('')
})

test('a disabled sticky child sets no inset', () => {
  const area = renderArea(
    <StickyHeader
      height={24}
      isEnabled={false}
    />
  )

  expect(area.style.getPropertyValue(INSET)).toBe('')
})
