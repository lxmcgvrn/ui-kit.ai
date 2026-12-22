import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Avatar, getInitials } from './avatar'

const PICTURE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

test('shows the initials of its `name`, or `?` without one', async () => {
    const screen = await render(<Avatar name='Ada Lovelace' />)
    await expect.element(screen.getByText('AL')).toBeVisible()

    await screen.rerender(<Avatar />)
    await expect.element(screen.getByText('?')).toBeVisible()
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

test('shows a new picture once it loads', async () => {
    const screen = await render(<Avatar name='Ada Lovelace' />)

    await screen.rerender(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await expect.element(screen.getByRole('img')).toHaveAttribute('src', PICTURE)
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

test('puts its `className` over its own', async () => {
    const screen = await render(
        <Avatar
            className='size-6'
            name='Ada Lovelace'
        />
    )

    await expect.element(screen.getByText('AL')).toHaveClass('size-6')
})

test.each([{ name: 'Ada Lovelace' }, { src: 'data:,' }, { isLoading: true }])(
    'gives its ref to its root element, with %o',
    async (props) => {
        const ref = createRef<HTMLDivElement>()

        await render(
            <Avatar
                {...props}
                ref={ref}
            />
        )

        expect(ref.current?.tagName).toBe('DIV')
    }
)

test.each([
    { initials: 'A', name: 'Ada' },
    { initials: 'AL', name: 'Ada Lovelace' },
    { initials: 'AK', name: 'Ada King Lovelace' },
    { initials: '?', name: undefined },
])('`getInitials` gives $initials for $name', ({ initials, name }) => {
    expect(getInitials(name)).toBe(initials)
})
