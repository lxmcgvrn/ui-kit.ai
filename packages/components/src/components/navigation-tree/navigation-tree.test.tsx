import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { RouterProvider } from '../router-provider/router-provider'
import { NavigationTree, NavigationTreeItem } from './navigation-tree'

const items = (
    <>
        <NavigationTreeItem
            href='#docs'
            title='Docs'
        />
        <NavigationTreeItem
            id='components'
            title='Components'
        >
            <NavigationTreeItem
                href='#button'
                title='Button'
            />
        </NavigationTreeItem>
    </>
)

test('links each item to its `href`', async () => {
    const navigate = vi.fn()
    const screen = await render(
        <RouterProvider navigate={navigate}>
            <NavigationTree aria-label='Pages'>{items}</NavigationTree>
        </RouterProvider>
    )
    const link = screen.getByRole('link', { name: 'Docs' })
    await expect.element(link).toHaveAttribute('href', '#docs')

    await link.click()

    expect(navigate).toHaveBeenCalledExactlyOnceWith('#docs', undefined)
})

test('marks the item that `selectedRoute` matches as the current page', async () => {
    const screen = await render(
        <NavigationTree
            aria-label='Pages'
            defaultExpandedKeys={['components']}
            selectedRoute='#button'
        >
            {items}
        </NavigationTree>
    )
    const button = screen.getByRole('link', { name: 'Button' })
    const docs = screen.getByRole('link', { name: 'Docs' })
    await expect.element(button).toHaveAttribute('aria-current', 'page')
    await expect.element(docs).not.toHaveAttribute('aria-current')

    await screen.rerender(
        <NavigationTree
            aria-label='Pages'
            defaultExpandedKeys={['components']}
            selectedRoute='#docs'
        >
            {items}
        </NavigationTree>
    )

    await expect.element(docs).toHaveAttribute('aria-current', 'page')
    await expect.element(button).not.toHaveAttribute('aria-current')
})

test('shows and hides the items in an item with no `href` when pressed', async () => {
    const screen = await render(<NavigationTree aria-label='Pages'>{items}</NavigationTree>)
    const button = screen.getByRole('link', { name: 'Button' })
    await expect.element(button).not.toBeInTheDocument()

    await screen.getByText('Components').click()
    await expect.element(button).toBeVisible()

    await screen.getByText('Components').click()
    await expect.element(button).not.toBeInTheDocument()
})

test('shows the items in an item with an `href` with its chevron', async () => {
    const navigate = vi.fn()
    const screen = await render(
        <RouterProvider navigate={navigate}>
            <NavigationTree aria-label='Pages'>
                <NavigationTreeItem
                    href='#components'
                    title='Components'
                >
                    <NavigationTreeItem
                        href='#button'
                        title='Button'
                    />
                </NavigationTreeItem>
            </NavigationTree>
        </RouterProvider>
    )

    await screen.getByRole('button', { name: 'Expand Components' }).click()

    await expect.element(screen.getByRole('link', { name: 'Button' })).toBeVisible()
    expect(navigate).not.toHaveBeenCalled()
})

test('moves between items, and opens them, with the arrow keys', async () => {
    const screen = await render(<NavigationTree aria-label='Pages'>{items}</NavigationTree>)

    await userEvent.tab()
    await expect.element(screen.getByRole('link', { name: 'Docs' })).toHaveFocus()

    await userEvent.keyboard('{ArrowDown}{ArrowRight}')
    await expect.element(screen.getByRole('link', { name: 'Button' })).toBeVisible()

    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByRole('link', { name: 'Button' })).toHaveFocus()
})

test("includes an item's `count` in its link", async () => {
    const screen = await render(
        <NavigationTree aria-label='Repository'>
            <NavigationTreeItem
                count={0}
                href='#issues'
                title='Issues'
            />
        </NavigationTree>
    )

    await expect.element(screen.getByRole('link')).toHaveTextContent('Issues0')
})

test("gives each part's render props to `className`", async () => {
    const screen = await render(
        <NavigationTree
            aria-label='Pages'
            className={({ isEmpty }) => (isEmpty ? 'empty' : 'full')}
            selectedRoute='#docs'
        >
            <NavigationTreeItem
                className={({ isCurrent }) => (isCurrent ? 'on' : 'off')}
                href='#docs'
                title='Docs'
            />
            <NavigationTreeItem
                className={({ isCurrent }) => (isCurrent ? 'on' : 'off')}
                href='#theme'
                title='Theme'
            />
        </NavigationTree>
    )

    await expect.element(screen.getByRole('treegrid')).toHaveClass('full')
    await expect.element(screen.getByRole('row', { name: 'Docs' })).toHaveClass('on')
    await expect.element(screen.getByRole('row', { name: 'Theme' })).toHaveClass('off')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <NavigationTree
            aria-label='Pages'
            className={className.tree}
        >
            <NavigationTreeItem
                className={className.item}
                href='#docs'
                title='Docs'
            />
        </NavigationTree>
    )
    const screen = await render(parts())
    const tree = screen.getByRole('treegrid')
    const item = screen.getByRole('row')
    await expect.element(tree).toHaveClass('w-full')
    await expect.element(item).toHaveClass('rounded-sm')

    await screen.rerender(parts({ item: 'rounded-lg', tree: 'w-sm' }))

    await expect.element(tree).toHaveClass('w-sm')
    await expect.element(tree).not.toHaveClass('w-full')
    await expect.element(item).toHaveClass('rounded-lg')
    await expect.element(item).not.toHaveClass('rounded-sm')
})

test('gives refs to each of its parts', async () => {
    const tree = createRef<HTMLDivElement>()
    const item = createRef<HTMLDivElement>()

    const screen = await render(
        <NavigationTree
            aria-label='Pages'
            ref={tree}
        >
            <NavigationTreeItem
                href='#docs'
                ref={item}
                title='Docs'
            />
        </NavigationTree>
    )

    expect(tree.current).toBe(screen.getByRole('treegrid').element())
    expect(item.current).toBe(screen.getByRole('row').element())
})
