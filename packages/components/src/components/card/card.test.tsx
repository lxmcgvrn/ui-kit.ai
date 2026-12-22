import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Card, CardBody, CardFooter, CardHeader, CardTitle } from './card'
import { CardLink } from './card-link'

test('has a title that is a level 3 heading', async () => {
    const screen = await render(
        <Card>
            <CardHeader>
                <CardTitle>Release</CardTitle>
            </CardHeader>
        </Card>
    )

    await expect.element(screen.getByRole('heading', { level: 3, name: 'Release' })).toBeVisible()
})

test('is a link to its `href`, as a `CardLink`', async () => {
    const onPress = vi.fn()
    const screen = await render(
        <CardLink
            href='#release'
            onPress={onPress}
        >
            Release
        </CardLink>
    )
    const link = screen.getByRole('link', { name: 'Release' })
    await expect.element(link).toHaveAttribute('href', '#release')

    await link.click()

    expect(onPress).toHaveBeenCalledOnce()
})

test("gives a `CardLink`'s render props to `className` and `children`", async () => {
    const screen = await render(
        <CardLink
            className={({ isFocused }) => (isFocused ? 'on' : 'off')}
            href='#release'
        >
            {({ isFocused }) => (isFocused ? 'Focused' : 'Not focused')}
        </CardLink>
    )
    const link = screen.getByRole('link')
    await expect.element(link).toHaveTextContent('Not focused')
    await expect.element(link).toHaveClass('off')

    await userEvent.tab()

    await expect.element(link).toHaveTextContent('Focused')
    await expect.element(link).toHaveClass('on')
})

test.each([
    { Component: Card, name: 'Card', original: 'rounded-lg', override: 'rounded-none' },
    { Component: CardHeader, name: 'CardHeader', original: 'px-4', override: 'px-8' },
    { Component: CardTitle, name: 'CardTitle', original: 'text-base', override: 'text-xl' },
    { Component: CardBody, name: 'CardBody', original: 'px-4', override: 'px-8' },
    { Component: CardFooter, name: 'CardFooter', original: 'px-4', override: 'px-8' },
    { Component: CardLink, name: 'CardLink', original: 'rounded-lg', override: 'rounded-none' },
])(
    "allows overriding a $name's styles with `className`, and passes on its other props",
    async ({ Component, original, override }) => {
        const screen = await render(<Component data-testid='part'>Release</Component>)
        const part = screen.getByTestId('part')
        await expect.element(part).toHaveClass(original)

        await screen.rerender(
            <Component
                className={override}
                data-testid='part'
            >
                Release
            </Component>
        )

        await expect.element(part).toHaveClass(override)
        await expect.element(part).not.toHaveClass(original)
    }
)

test('gives refs to each of its parts', async () => {
    const card = createRef<HTMLElement>()
    const header = createRef<HTMLElement>()
    const title = createRef<HTMLHeadingElement>()
    const body = createRef<HTMLDivElement>()
    const footer = createRef<HTMLElement>()
    const link = createRef<HTMLAnchorElement>()

    const screen = await render(
        <Card
            data-testid='card'
            ref={card}
        >
            <CardHeader
                data-testid='header'
                ref={header}
            >
                <CardTitle ref={title}>Release</CardTitle>
            </CardHeader>
            <CardBody
                data-testid='body'
                ref={body}
            >
                Fixes the build.
            </CardBody>
            <CardFooter
                data-testid='footer'
                ref={footer}
            >
                <CardLink
                    href='/release'
                    ref={link}
                >
                    Read more
                </CardLink>
            </CardFooter>
        </Card>
    )

    expect(card.current).toBe(screen.getByTestId('card').element())
    expect(header.current).toBe(screen.getByTestId('header').element())
    expect(title.current).toBe(screen.getByRole('heading').element())
    expect(body.current).toBe(screen.getByTestId('body').element())
    expect(footer.current).toBe(screen.getByTestId('footer').element())
    expect(link.current).toBe(screen.getByRole('link').element())
})
