import type { ReactNode } from 'react'

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { RouterProvider } from '../router-provider/router-provider'
import {
    NavigationTree,
    NavigationTreeHeader,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
    NavigationTreeSection,
} from './navigation-tree'

function Item({ children, href, name }: { children?: ReactNode; href?: string; name: string }) {
    return (
        <NavigationTreeItem
            href={href}
            id={name}
            textValue={name}
        >
            <NavigationTreeItemContent>
                <NavigationTreeItemLink>{name}</NavigationTreeItemLink>
            </NavigationTreeItemContent>
            {children}
        </NavigationTreeItem>
    )
}
Item.displayName = 'Item'

const items = (
    <>
        <Item
            href='#docs'
            name='Docs'
        />
        <Item name='Components'>
            <Item
                href='#button'
                name='Button'
            />
        </Item>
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
    const tree = (selectedRoute: string) => (
        <NavigationTree
            aria-label='Pages'
            defaultExpandedKeys={['Components']}
            selectedRoute={selectedRoute}
        >
            {items}
        </NavigationTree>
    )
    const screen = await render(tree('#button'))
    const button = screen.getByRole('link', { name: 'Button' })
    const docs = screen.getByRole('link', { name: 'Docs' })
    await expect.element(button).toHaveAttribute('aria-current', 'page')
    await expect.element(docs).not.toHaveAttribute('aria-current')

    await screen.rerender(tree('#docs'))

    await expect.element(docs).toHaveAttribute('aria-current', 'page')
    await expect.element(button).not.toHaveAttribute('aria-current')
})

test('names each section after its header', async () => {
    const screen = await render(
        <NavigationTree aria-label='Pages'>
            <NavigationTreeSection>
                <NavigationTreeHeader>Components</NavigationTreeHeader>
                <Item
                    href='#button'
                    name='Button'
                />
            </NavigationTreeSection>
        </NavigationTree>
    )

    const section = screen.getByRole('rowgroup', { name: 'Components' })
    await expect.element(section.getByRole('link', { name: 'Button' })).toBeVisible()
})

test('shows and hides the items in an item with no `href` when pressed', async () => {
    const screen = await render(<NavigationTree aria-label='Pages'>{items}</NavigationTree>)
    const button = screen.getByRole('link', { name: 'Button' })
    const components = screen.getByRole('link', { name: 'Components' })
    await expect.element(button).not.toBeInTheDocument()

    await components.click()
    await expect.element(button).toBeVisible()

    await components.click()
    await expect.element(button).not.toBeInTheDocument()
})

test('shows the items in an item with an `href` with its chevron', async () => {
    const navigate = vi.fn()
    const screen = await render(
        <RouterProvider navigate={navigate}>
            <NavigationTree aria-label='Pages'>
                <Item
                    href='#components'
                    name='Components'
                >
                    <Item
                        href='#button'
                        name='Button'
                    />
                </Item>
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
                textValue='Docs'
            >
                <NavigationTreeItemContent>
                    <NavigationTreeItemLink
                        className={({ isFocused }) => (isFocused ? 'on' : 'off')}
                    >
                        Docs
                    </NavigationTreeItemLink>
                </NavigationTreeItemContent>
            </NavigationTreeItem>
        </NavigationTree>
    )
    await expect.element(screen.getByRole('treegrid')).toHaveClass('full')
    await expect.element(screen.getByRole('row')).toHaveClass('on')
    await expect.element(screen.getByRole('link')).toHaveClass('off')

    await userEvent.tab()

    await expect.element(screen.getByRole('link')).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <NavigationTree
            aria-label='Pages'
            className={className.tree}
        >
            <NavigationTreeSection className={className.section}>
                <NavigationTreeHeader
                    className={className.header}
                    data-testid='header'
                >
                    Getting started
                </NavigationTreeHeader>
                <NavigationTreeItem
                    className={className.item}
                    href='#docs'
                    textValue='Docs'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink className={className.link}>
                            Docs
                        </NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
            </NavigationTreeSection>
        </NavigationTree>
    )
    const screen = await render(parts())
    const tree = screen.getByRole('treegrid')
    const section = screen.getByRole('rowgroup')
    const header = screen.getByTestId('header')
    const item = screen.getByRole('row', { name: 'Docs' })
    const link = screen.getByRole('link')
    await expect.element(tree).toHaveClass('w-full')
    await expect.element(section).toHaveClass('not-first:mt-4')
    await expect.element(header).toHaveClass('text-xs')
    await expect.element(item).toHaveClass('rounded-sm')
    await expect.element(link).toHaveClass('gap-1.5')

    await screen.rerender(
        parts({
            header: 'text-sm',
            item: 'rounded-lg',
            link: 'gap-4',
            section: 'not-first:mt-8',
            tree: 'w-sm',
        })
    )

    await expect.element(tree).toHaveClass('w-sm')
    await expect.element(tree).not.toHaveClass('w-full')
    await expect.element(section).toHaveClass('not-first:mt-8')
    await expect.element(section).not.toHaveClass('not-first:mt-4')
    await expect.element(header).toHaveClass('text-sm')
    await expect.element(header).not.toHaveClass('text-xs')
    await expect.element(item).toHaveClass('rounded-lg')
    await expect.element(item).not.toHaveClass('rounded-sm')
    await expect.element(link).toHaveClass('gap-4')
    await expect.element(link).not.toHaveClass('gap-1.5')
})

test('gives refs to each of its parts', async () => {
    const tree = createRef<HTMLDivElement>()
    const section = createRef<HTMLDivElement>()
    const header = createRef<HTMLDivElement>()
    const item = createRef<HTMLDivElement>()
    const link = createRef<HTMLAnchorElement>()

    const screen = await render(
        <NavigationTree
            aria-label='Pages'
            ref={tree}
        >
            <NavigationTreeSection ref={section}>
                <NavigationTreeHeader
                    data-testid='header'
                    ref={header}
                >
                    Getting started
                </NavigationTreeHeader>
                <NavigationTreeItem
                    href='#docs'
                    ref={item}
                    textValue='Docs'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink ref={link}>Docs</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
            </NavigationTreeSection>
        </NavigationTree>
    )

    expect(tree.current).toBe(screen.getByRole('treegrid').element())
    expect(section.current).toBe(screen.getByRole('rowgroup').element())
    expect(header.current).toBe(screen.getByTestId('header').element())
    expect(item.current).toBe(screen.getByRole('row', { name: 'Docs' }).element())
    expect(link.current).toBe(screen.getByRole('link').element())
})
