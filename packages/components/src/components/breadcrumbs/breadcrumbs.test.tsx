import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Breadcrumb, Breadcrumbs } from './breadcrumbs'

test('links to each page, and marks the last as the current one', async () => {
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb href='/docs'>Docs</Breadcrumb>
            <Breadcrumb href='/docs/components'>Components</Breadcrumb>
            <Breadcrumb>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )
    const docs = screen.getByRole('link', { name: 'Docs' })
    const current = screen.getByRole('link', { name: 'Breadcrumbs' })

    await expect.element(docs).toHaveAttribute('href', '/docs')
    await expect.element(docs).not.toHaveAttribute('aria-current')
    await expect.element(current).toHaveAttribute('aria-current', 'page')
})

test('calls `onAction` with the `id` of the breadcrumb pressed, unless it is the current page', async () => {
    const onAction = vi.fn()
    const screen = await render(
        <Breadcrumbs onAction={onAction}>
            <Breadcrumb id='docs'>Docs</Breadcrumb>
            <Breadcrumb id='breadcrumbs'>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )

    await screen.getByRole('link', { name: 'Docs' }).click()
    await screen.getByRole('link', { name: 'Breadcrumbs' }).click({ force: true })

    expect(onAction).toHaveBeenCalledExactlyOnceWith('docs')
})

test('does nothing when pressed while disabled', async () => {
    const onAction = vi.fn()
    const screen = await render(
        <Breadcrumbs
            isDisabled
            onAction={onAction}
        >
            <Breadcrumb id='docs'>Docs</Breadcrumb>
            <Breadcrumb id='breadcrumbs'>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )

    await screen.getByRole('link', { name: 'Docs' }).click({ force: true })

    expect(onAction).not.toHaveBeenCalled()
})

test('separates each breadcrumb from the next, with or without an `href`', async () => {
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb href='/docs'>Docs</Breadcrumb>
            <Breadcrumb>Components</Breadcrumb>
            <Breadcrumb href='/docs/components/breadcrumbs'>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )
    const separator = (index: number) =>
        screen.getByRole('listitem').nth(index).getByRole('img', { includeHidden: true })

    await expect.element(separator(0)).toBeVisible()
    await expect.element(separator(1)).toBeVisible()
    await expect.element(separator(2)).not.toBeInTheDocument()
})

test('gives its other props to the link alone, so handlers are called once', async () => {
    const onMouseEnter = vi.fn()
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb
                aria-label='Documentation'
                href='/docs'
                onMouseEnter={onMouseEnter}
            >
                Docs
            </Breadcrumb>
        </Breadcrumbs>
    )

    await screen.getByRole('link', { name: 'Documentation' }).hover()

    expect(onMouseEnter).toHaveBeenCalledOnce()
    await expect.element(screen.getByRole('listitem')).not.toHaveAttribute('aria-label')
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb className={({ isCurrent }) => (isCurrent ? 'on' : 'off')}>Docs</Breadcrumb>
        </Breadcrumbs>
    )

    await expect.element(screen.getByRole('listitem')).toHaveClass('on')
})

test("allows overriding each part's styles with `className`, and gives an item its `style`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <Breadcrumbs className={className.list}>
            <Breadcrumb
                className={className.item}
                style={{ order: 1 }}
            >
                Docs
            </Breadcrumb>
        </Breadcrumbs>
    )
    const screen = await render(parts())
    const list = screen.getByRole('list')
    const item = screen.getByRole('listitem')
    await expect.element(list).toHaveClass('gap-2')
    await expect.element(item).toHaveClass('gap-2')

    await screen.rerender(parts({ item: 'gap-4', list: 'gap-4' }))

    await expect.element(list).toHaveClass('gap-4')
    await expect.element(list).not.toHaveClass('gap-2')
    await expect.element(item).toHaveClass('gap-4')
    await expect.element(item).not.toHaveClass('gap-2')
    await expect.element(item).toHaveStyle({ order: '1' })
    await expect.element(screen.getByRole('link')).not.toHaveStyle({ order: '1' })
})

test('gives refs to each of its parts', async () => {
    const breadcrumbs = createRef<HTMLOListElement>()
    const docs = createRef<HTMLLIElement>()
    const current = createRef<HTMLLIElement>()

    const screen = await render(
        <Breadcrumbs ref={breadcrumbs}>
            <Breadcrumb
                href='/docs'
                ref={docs}
            >
                Docs
            </Breadcrumb>
            <Breadcrumb ref={current}>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )

    expect(breadcrumbs.current).toBe(screen.getByRole('list').element())
    expect(docs.current).toBe(screen.getByRole('listitem').nth(0).element())
    expect(current.current).toBe(screen.getByRole('listitem').nth(1).element())
})
