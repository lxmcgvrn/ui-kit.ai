import { render, screen } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'

import {
  Pagination,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPages,
  PaginationPrevious,
  type PaginationProps,
  PaginationSummary,
} from './pagination'

function renderPagination(props: Partial<PaginationProps> = {}) {
  return render(
    <Pagination
      total={100}
      {...props}
    >
      <PaginationSummary />
      <PaginationFirst />
      <PaginationPrevious />
      <PaginationPages />
      <PaginationNext />
      <PaginationLast />
    </Pagination>
  )
}

const next = () => screen.getByRole('button', { name: 'Next page' })
const previous = () => screen.getByRole('button', { name: 'Previous page' })
const first = () => screen.getByRole('button', { name: 'First page' })
const last = () => screen.getByRole('button', { name: 'Last page' })
const currentPage = () => screen.getByRole('button', { current: 'page' })

test('the navigation landmark has an accessible label', () => {
  renderPagination()

  expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
})

test('a label the consumer passes replaces the default', () => {
  renderPagination({ 'aria-label': 'Results' })

  expect(screen.getByRole('navigation', { name: 'Results' })).toBeInTheDocument()
})

test('the summary tells which items are on the page', () => {
  renderPagination({ defaultPage: 2 })

  expect(screen.getByText('11-20 of 100')).toBeInTheDocument()
})

test('the last page of the summary ends at the total', () => {
  renderPagination({ defaultPage: 3, total: 25 })

  expect(screen.getByText('21-25 of 25')).toBeInTheDocument()
})

test('pressing next moves to the next page and calls onPageChange', async () => {
  const onPageChange = vi.fn()
  renderPagination({ onPageChange })

  await userEvent.click(next())

  expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2)
  expect(currentPage()).toHaveTextContent('2')
  expect(screen.getByText('11-20 of 100')).toBeInTheDocument()
})

test('pressing previous moves to the previous page', async () => {
  renderPagination({ defaultPage: 5 })

  await userEvent.click(previous())

  expect(currentPage()).toHaveTextContent('4')
})

test('pressing first jumps to the first page', async () => {
  renderPagination({ defaultPage: 7 })

  await userEvent.click(first())

  expect(currentPage()).toHaveTextContent('1')
})

test('pressing last jumps to the last page', async () => {
  renderPagination()

  await userEvent.click(last())

  expect(currentPage()).toHaveTextContent('10')
})

test('first and previous are disabled on the first page', () => {
  renderPagination()

  expect(first()).toBeDisabled()
  expect(previous()).toBeDisabled()
  expect(next()).toBeEnabled()
  expect(last()).toBeEnabled()
})

test('next and last are disabled on the last page', () => {
  renderPagination({ defaultPage: 10 })

  expect(next()).toBeDisabled()
  expect(last()).toBeDisabled()
  expect(first()).toBeEnabled()
  expect(previous()).toBeEnabled()
})

test('the controls step with the keyboard', async () => {
  renderPagination()

  next().focus()
  await userEvent.keyboard('{Enter}')

  expect(currentPage()).toHaveTextContent('2')
})

test('pressing a page button jumps to that page and moves aria-current', async () => {
  renderPagination({ defaultPage: 1 })
  expect(currentPage()).toHaveTextContent('1')

  await userEvent.click(screen.getByRole('button', { name: 'Page 3' }))

  expect(currentPage()).toHaveTextContent('3')
  expect(screen.getAllByRole('button', { current: 'page' })).toHaveLength(1)
})

test('a page button past the ellipsis is reachable once the page nears it', async () => {
  renderPagination({ defaultPage: 1 })
  expect(screen.queryByRole('button', { name: 'Page 8' })).toBeNull()

  await userEvent.click(last())

  expect(screen.getByRole('button', { name: 'Page 8' })).toBeInTheDocument()
})

test('the first and last page always have a button', () => {
  renderPagination({ defaultPage: 5, total: 200 })

  expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Page 20' })).toBeInTheDocument()
})

test('a sibling count of 0 shows only the current page between the ends', () => {
  render(
    <Pagination
      defaultPage={10}
      total={200}
    >
      <PaginationPages siblingCount={0} />
    </Pagination>
  )

  expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['1', '10', '20'])
})

test('a controlled pagination reports the change without moving by itself', async () => {
  const onPageChange = vi.fn()
  renderPagination({ onPageChange, page: 2 })

  await userEvent.click(next())

  expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3)
  expect(currentPage()).toHaveTextContent('2')
})

test('a controlled pagination follows the page its parent sets', async () => {
  function Controlled() {
    const [page, setPage] = useState(2)

    return (
      <Pagination
        onPageChange={setPage}
        page={page}
        total={100}
      >
        <PaginationNext />
        <PaginationPages />
      </Pagination>
    )
  }
  Controlled.displayName = 'Controlled'
  render(<Controlled />)

  await userEvent.click(next())

  expect(currentPage()).toHaveTextContent('3')
})

test('an accessible label the consumer passes replaces the default', () => {
  render(
    <Pagination total={100}>
      <PaginationNext aria-label='Newer results' />
    </Pagination>
  )

  expect(screen.getByRole('button', { name: 'Newer results' })).toBeInTheDocument()
})

test('a consumer onPress runs along with the step', async () => {
  const onPress = vi.fn()
  render(
    <Pagination total={100}>
      <PaginationNext onPress={onPress} />
      <PaginationPages />
    </Pagination>
  )

  await userEvent.click(next())

  expect(onPress).toHaveBeenCalledOnce()
  expect(currentPage()).toHaveTextContent('2')
})

test('with no items every control is disabled and no pages show', () => {
  renderPagination({ total: 0 })

  expect(first()).toBeDisabled()
  expect(previous()).toBeDisabled()
  expect(next()).toBeDisabled()
  expect(last()).toBeDisabled()
  expect(screen.getByText('0 of 0')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^Page/ })).toBeNull()
})

test('a page past the end shows as the last page', () => {
  renderPagination({ defaultPage: 99 })

  expect(currentPage()).toHaveTextContent('10')
  expect(next()).toBeDisabled()
  expect(screen.getByText('91-100 of 100')).toBeInTheDocument()
})

test('a page before the start shows as the first page', () => {
  renderPagination({ defaultPage: -3 })

  expect(currentPage()).toHaveTextContent('1')
  expect(previous()).toBeDisabled()
})

test('a single page leaves every step disabled', () => {
  renderPagination({ total: 5 })

  expect(next()).toBeDisabled()
  expect(previous()).toBeDisabled()
  expect(screen.getByText('1-5 of 5')).toBeInTheDocument()
})

test('children of the summary replace the default text', () => {
  render(
    <Pagination total={100}>
      <PaginationSummary>Showing everything</PaginationSummary>
    </Pagination>
  )

  expect(screen.getByText('Showing everything')).toBeInTheDocument()
})

test('a function child of the summary receives the state', () => {
  render(
    <Pagination
      defaultPage={2}
      total={100}
    >
      <PaginationSummary>{({ page, pageCount }) => `Page ${String(page)} of ${String(pageCount)}`}</PaginationSummary>
    </Pagination>
  )

  expect(screen.getByText('Page 2 of 10')).toBeInTheDocument()
})

test('the summary is a polite live region', () => {
  renderPagination()

  expect(screen.getByText('1-10 of 100')).toHaveAttribute('aria-live', 'polite')
})

test('a part outside a Pagination says so', () => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)

  expect(() => render(<PaginationNext />)).toThrow('PaginationNext must be rendered inside a Pagination')
})
