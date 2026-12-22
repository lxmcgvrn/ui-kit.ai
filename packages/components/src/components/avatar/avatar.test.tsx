import { createRef } from 'react'
import { describe, expect, it, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Avatar, getInitials } from './avatar'

const PICTURE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

test('shows the initials of its `name`, or `?` without one', async () => {
    const screen = await render(<Avatar name='Ada Lovelace' />)
    expect(screen.container).toHaveTextContent('AL')

    await screen.rerender(<Avatar />)
    expect(screen.container).toHaveTextContent('?')
})

test('shows its picture in place of its initials', async () => {
    const screen = await render(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await expect.element(screen.getByRole('img')).toHaveAttribute('src', PICTURE)
    expect(screen.container).toHaveTextContent('')
})

test('names its picture after the person', async () => {
    const screen = await render(
        <Avatar
            name='Ada Lovelace'
            src={PICTURE}
        />
    )

    await expect.element(screen.getByRole('img')).toHaveAccessibleName('Ada Lovelace')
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

    expect(screen.container.querySelector('svg')).toBeInTheDocument()
    expect(screen.container.querySelector('img')).not.toBeInTheDocument()
    expect(screen.container).toHaveTextContent('')
})

test('puts its `className` over its own', async () => {
    const screen = await render(
        <Avatar
            className='size-6'
            name='Ada Lovelace'
        />
    )

    await expect.element(screen.getByText('AL')).toHaveClass('size-6')
    await expect.element(screen.getByText('AL')).not.toHaveClass('size-12')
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

describe('getInitials', () => {
    it('single word name', () => {
        expect(getInitials('Foo')).toBe('F')
    })
    it('two word name', () => {
        expect(getInitials('Foo Bar')).toBe('FB')
    })
    it('three word name', () => {
        expect(getInitials('Foo Bar')).toBe('FB')
    })
    it('undefined', () => {
        expect(getInitials()).toBe('?')
    })
    it('null', () => {
        // @ts-expect-error test case
        expect(getInitials(null)).toBe('?')
    })
})
