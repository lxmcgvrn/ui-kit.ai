import { render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { Profiler } from 'react'
import { expect, test, vi } from 'vitest'

import { Button } from './button'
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

function renderArea(content: React.ReactNode = tallContent) {
  render(
    <ScrollArea
      aria-label='Scrollable'
      data-testid='area'
      style={areaSize}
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
