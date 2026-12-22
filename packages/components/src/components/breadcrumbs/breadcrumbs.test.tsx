import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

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

    await userEvent.click(screen.getByRole('link', { name: 'Docs' }))
    await userEvent.click(screen.getByRole('link', { name: 'Breadcrumbs' }), { force: true })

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

    await userEvent.click(screen.getByRole('link', { name: 'Docs' }), { force: true })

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
    const items = screen.getByRole('listitem').elements()

    expect(items.map((item) => item.querySelector('svg') != null)).toEqual([true, true, false])
})

test('gives its `className` and `style` to the item, over its own', async () => {
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb
                className='gap-4'
                style={{ order: 1 }}
            >
                Docs
            </Breadcrumb>
        </Breadcrumbs>
    )
    const item = screen.getByRole('listitem')

    await expect.element(item).toHaveClass('gap-4')
    await expect.element(item).not.toHaveClass('gap-2')
    await expect.element(item).toHaveStyle({ order: '1' })
    await expect.element(screen.getByRole('link')).not.toHaveStyle({ order: '1' })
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

    await userEvent.hover(screen.getByRole('link', { name: 'Documentation' }))

    expect(onMouseEnter).toHaveBeenCalledOnce()
    await expect.element(screen.getByRole('listitem')).not.toHaveAttribute('aria-label')
})

test('gives refs to each of its parts', async () => {
    const breadcrumbs = createRef<HTMLOListElement>()
    const docs = createRef<HTMLLIElement>()
    const current = createRef<HTMLLIElement>()

    await render(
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

    expect(breadcrumbs.current?.tagName).toBe('OL')
    expect(docs.current?.tagName).toBe('LI')
    expect(current.current?.tagName).toBe('LI')
})
