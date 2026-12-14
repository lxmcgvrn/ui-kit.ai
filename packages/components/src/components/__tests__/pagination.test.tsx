import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { type ComponentProps, useState } from 'react'
import { I18nProvider } from 'react-aria-components'
import { expect, it, vi } from 'vitest'

import { Pagination } from '../pagination'

function renderPagination(props: Partial<ComponentProps<typeof Pagination>> = {}) {
    return render(
        <Pagination
            total={100}
            {...props}
        />
    )
}

const next = () => screen.getByRole('button', { name: 'Next page' })
const previous = () => screen.getByRole('button', { name: 'Previous page' })
const first = () => screen.getByRole('button', { name: 'First page' })
const last = () => screen.getByRole('button', { name: 'Last page' })
const currentPage = () => screen.getByRole('button', { current: 'page' })
const pageSizeSelect = () => screen.getByRole('button', { name: /Rows per page/ })

async function pickPageSize(size: string) {
    const user = userEvent.setup()
    await user.click(pageSizeSelect())
    await user.click(await screen.findByRole('option', { name: size }))
}

it('labels the navigation landmark', () => {
    renderPagination()

    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
})

it('uses the label the consumer passes', () => {
    renderPagination({ 'aria-label': 'Results' })

    expect(screen.getByRole('navigation', { name: 'Results' })).toBeInTheDocument()
})

it('summarises which items are on the page', () => {
    renderPagination({ defaultPage: 3, total: 25 })

    expect(screen.getByText('21-25 of 25')).toHaveAttribute('aria-live', 'polite')
})

it('formats numbers for the locale', () => {
    render(
        <I18nProvider locale='de-DE'>
            <Pagination
                defaultPage={2}
                total={12000}
            />
        </I18nProvider>
    )

    expect(screen.getByText('11-20 of 12.000')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Page 1.200' })).toBeInTheDocument()
})

it('steps through the pages and calls onPageChange', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    renderPagination({ onPageChange })

    await user.click(next())
    expect(onPageChange).toHaveBeenLastCalledWith(2)
    expect(currentPage()).toHaveTextContent('2')
    expect(screen.getByText('11-20 of 100')).toBeInTheDocument()

    await user.click(last())
    expect(currentPage()).toHaveTextContent('10')

    await user.click(previous())
    expect(currentPage()).toHaveTextContent('9')

    await user.click(first())
    expect(currentPage()).toHaveTextContent('1')

    await user.click(screen.getByRole('button', { name: 'Page 3' }))
    expect(currentPage()).toHaveTextContent('3')
    expect(onPageChange).toHaveBeenCalledTimes(5)
})

it('disables the steps past either end', () => {
    const { rerender } = renderPagination({ page: 1 })

    expect(first()).toBeDisabled()
    expect(previous()).toBeDisabled()
    expect(next()).toBeEnabled()

    rerender(
        <Pagination
            page={10}
            total={100}
        />
    )

    expect(next()).toBeDisabled()
    expect(last()).toBeDisabled()
    expect(previous()).toBeEnabled()
})

it('moves focus to the current page when a step reaches either end', async () => {
    const user = userEvent.setup()
    renderPagination({ defaultPage: 2 })

    await user.click(previous())
    expect(currentPage()).toHaveTextContent('1')
    expect(currentPage()).toHaveFocus()

    await user.click(last())
    expect(currentPage()).toHaveTextContent('10')
    expect(currentPage()).toHaveFocus()
})

it('keeps focus on a step that stays enabled', async () => {
    const user = userEvent.setup()
    renderPagination({ defaultPage: 5 })

    await user.click(next())
    expect(next()).toHaveFocus()
})

it('passes other props to the navigation landmark', () => {
    render(
        <Pagination
            data-testid='pager'
            id='orders-pager'
            style={{ marginTop: 8 }}
            total={100}
        />
    )

    const nav = screen.getByRole('navigation')
    expect(nav).toHaveAttribute('id', 'orders-pager')
    expect(nav).toHaveAttribute('data-testid', 'pager')
    expect(nav).toHaveStyle({ marginTop: '8px' })
})

it('shows the pages around the current one with ellipses', () => {
    renderPagination({ defaultPage: 10, siblingCount: 0, total: 200 })

    expect(
        screen.getAllByRole('button', { name: /^Page/ }).map((button) => button.textContent)
    ).toEqual(['1', '10', '20'])
})

it('reports a controlled page change without moving by itself', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    renderPagination({ onPageChange, page: 2 })

    await user.click(next())

    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3)
    expect(currentPage()).toHaveTextContent('2')
})

it('follows the page its parent sets', async () => {
    const user = userEvent.setup()
    function Controlled() {
        const [page, setPage] = useState(2)

        return (
            <Pagination
                onPageChange={setPage}
                page={page}
                total={100}
            />
        )
    }
    Controlled.displayName = 'Controlled'
    render(<Controlled />)

    await user.click(next())

    expect(currentPage()).toHaveTextContent('3')
})

it('clamps a page out of range to the nearest page and reports it', () => {
    const onPageChange = vi.fn()
    const { rerender } = renderPagination({ onPageChange, page: 99 })

    expect(currentPage()).toHaveTextContent('10')
    expect(screen.getByText('91-100 of 100')).toBeInTheDocument()
    expect(onPageChange).toHaveBeenLastCalledWith(10)

    rerender(
        <Pagination
            onPageChange={onPageChange}
            page={99}
            total={45}
        />
    )
    expect(currentPage()).toHaveTextContent('5')
    expect(onPageChange).toHaveBeenLastCalledWith(5)

    rerender(
        <Pagination
            onPageChange={onPageChange}
            page={-3}
            total={45}
        />
    )
    expect(currentPage()).toHaveTextContent('1')
    expect(onPageChange).toHaveBeenLastCalledWith(1)
})

it('waits for the total before reporting a clamped page', () => {
    const onPageChange = vi.fn()
    const { rerender } = renderPagination({ isLoading: true, onPageChange, page: 5, total: 0 })

    expect(onPageChange).not.toHaveBeenCalled()

    rerender(
        <Pagination
            onPageChange={onPageChange}
            page={5}
            total={100}
        />
    )
    expect(onPageChange).not.toHaveBeenCalled()
})

it('clamps the page when the page size grows', () => {
    const { rerender } = renderPagination({ page: 10, pageSize: 10 })

    rerender(
        <Pagination
            page={10}
            pageSize={50}
            total={100}
        />
    )

    expect(currentPage()).toHaveTextContent('2')
    expect(screen.getByText('51-100 of 100')).toBeInTheDocument()
})

it('disables every step and shows no pages with no items', () => {
    renderPagination({ total: 0 })

    expect(first()).toBeDisabled()
    expect(previous()).toBeDisabled()
    expect(next()).toBeDisabled()
    expect(last()).toBeDisabled()
    expect(screen.getByText('0 of 0')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Page/ })).toBeNull()
})

it('offers 10, 20 and 50 rows per page by default', async () => {
    const user = userEvent.setup()
    renderPagination()

    await user.click(pageSizeSelect())

    expect((await screen.findAllByRole('option')).map((option) => option.textContent)).toEqual([
        '10',
        '20',
        '50',
    ])
})

it('offers the page sizes the consumer passes, and the current one', async () => {
    const user = userEvent.setup()
    renderPagination({ defaultPageSize: 15, pageSizeOptions: [25, 50] })

    expect(pageSizeSelect()).toHaveTextContent('15')
    await user.click(pageSizeSelect())

    expect((await screen.findAllByRole('option')).map((option) => option.textContent)).toEqual([
        '15',
        '25',
        '50',
    ])
})

it('changes the page size and keeps the first item in view', async () => {
    const onPageChange = vi.fn()
    const onPageSizeChange = vi.fn()
    renderPagination({ defaultPage: 3, onPageChange, onPageSizeChange })

    await pickPageSize('20')

    expect(onPageSizeChange).toHaveBeenCalledExactlyOnceWith(20)
    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2)
    expect(currentPage()).toHaveTextContent('2')
    expect(screen.getByText('21-40 of 100')).toBeInTheDocument()
})

it('keeps the page when its first item stays on it', async () => {
    const onPageChange = vi.fn()
    renderPagination({ onPageChange })

    await pickPageSize('20')

    expect(onPageChange).not.toHaveBeenCalled()
    expect(screen.getByText('1-20 of 100')).toBeInTheDocument()
})

it('reports a controlled page size change without applying it', async () => {
    const onPageSizeChange = vi.fn()
    renderPagination({ onPageSizeChange, pageSize: 10 })

    await pickPageSize('20')

    expect(onPageSizeChange).toHaveBeenCalledExactlyOnceWith(20)
    expect(screen.getByText('1-10 of 100')).toBeInTheDocument()
})

it('shows a loading summary and disables the page size while loading', () => {
    renderPagination({ isLoading: true, total: 0 })

    expect(screen.getByText('Loading…')).toBeInTheDocument()
    expect(pageSizeSelect()).toBeDisabled()
})
