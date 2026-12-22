import { createRef } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { expect, onTestFinished, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { page } from 'vitest/browser'

import { Avatar } from './avatar'

const PICTURE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
const BROKEN_PICTURE = 'data:,'

test.each([
    { initials: 'A', name: 'Ada' },
    { initials: 'AL', name: 'Ada Lovelace' },
    { initials: 'AK', name: 'Ada King Lovelace' },
    { initials: '?', name: undefined },
])('shows $initials when its `name` is $name', async ({ initials, name }) => {
    const screen = await render(<Avatar name={name} />)

    await expect.element(screen.getByText(initials)).toBeVisible()
})

test('shows its picture in place of its initials, named after the person', async () => {
    const screen = await render(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await expect
        .element(screen.getByRole('img', { name: 'Ada Lovelace' }))
        .toHaveAttribute('src', PICTURE)
    await expect.element(screen.getByText('AL')).not.toBeInTheDocument()
})

test("shows its initials when its picture can't be loaded, until it has a new one", async () => {
    const screen = await render(
        <Avatar
            name='Ada Lovelace'
            src={BROKEN_PICTURE}
        />
    )
    await expect.element(screen.getByText('AL')).toBeVisible()
    await expect.element(screen.getByRole('img')).not.toBeInTheDocument()

    await screen.rerender(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )
    await expect.element(screen.getByRole('img')).toHaveAttribute('src', PICTURE)
})

test('shows its initials when its picture fails before it hydrates', async () => {
    const avatar = (
        <Avatar
            name='Ada Lovelace'
            src={BROKEN_PICTURE}
        />
    )
    const container = document.body.appendChild(document.createElement('div'))
    onTestFinished(() => container.remove())
    container.innerHTML = renderToString(avatar)
    await expect.element(page.getByRole('img')).toHaveProperty('complete', true)

    const root = hydrateRoot(container, avatar)
    onTestFinished(() => root.unmount())

    await expect.element(page.getByText('AL')).toBeVisible()
})

test('goes back to its initials when its `src` is removed', async () => {
    const screen = await render(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await screen.rerender(<Avatar name='Ada Lovelace' />)

    await expect.element(screen.getByText('AL')).toBeVisible()
    await expect.element(screen.getByRole('img')).not.toBeInTheDocument()
})

test('shows a loader in place of its picture and initials', async () => {
    const screen = await render(
        <Avatar
            isLoading
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await expect.element(screen.getByRole('img', { includeHidden: true })).toBeVisible()
    await expect.element(screen.getByRole('img', { name: 'Ada Lovelace' })).not.toBeInTheDocument()
    await expect.element(screen.getByText('AL')).not.toBeInTheDocument()
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Avatar name='Ada Lovelace' />)
    const avatar = screen.getByText('AL')
    await expect.element(avatar).toHaveClass('size-12')

    await screen.rerender(
        <Avatar
            className='size-6'
            name='Ada Lovelace'
        />
    )

    await expect.element(avatar).toHaveClass('size-6')
    await expect.element(avatar).not.toHaveClass('size-12')
})

test.each([{ name: 'Ada Lovelace' }, { src: PICTURE }, { isLoading: true }])(
    'gives its ref to its root element, with %o',
    async (props) => {
        const ref = createRef<HTMLDivElement>()

        const screen = await render(
            <Avatar
                {...props}
                ref={ref}
            />
        )

        expect(ref.current).toBe(screen.container.firstElementChild)
    }
)
