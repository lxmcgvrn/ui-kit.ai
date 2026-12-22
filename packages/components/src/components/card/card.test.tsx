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
    { className: 'rounded-none', name: 'Card', own: 'rounded-lg', Part: Card },
    { className: 'px-8', name: 'CardHeader', own: 'px-4', Part: CardHeader },
    { className: 'text-xl', name: 'CardTitle', own: 'text-base', Part: CardTitle },
    { className: 'px-8', name: 'CardBody', own: 'px-4', Part: CardBody },
    { className: 'px-8', name: 'CardFooter', own: 'px-4', Part: CardFooter },
    { className: 'rounded-none', name: 'CardLink', own: 'rounded-lg', Part: CardLink },
])(
    "allows overriding a $name's styles with `className`, and passes on its other props",
    async ({ className, own, Part }) => {
        const screen = await render(<Part data-testid='part'>Release</Part>)
        const part = screen.getByTestId('part')
        await expect.element(part).toHaveClass(own)

        await screen.rerender(
            <Part
                className={className}
                data-testid='part'
            >
                Release
            </Part>
        )

        await expect.element(part).toHaveClass(className)
        await expect.element(part).not.toHaveClass(own)
    }
)

test('gives refs to each of its parts', async () => {
    const card = createRef<HTMLElement>()
    const header = createRef<HTMLElement>()
    const title = createRef<HTMLHeadingElement>()
    const body = createRef<HTMLDivElement>()
    const footer = createRef<HTMLElement>()
    const link = createRef<HTMLAnchorElement>()

    await render(
        <Card ref={card}>
            <CardHeader ref={header}>
                <CardTitle ref={title}>Release</CardTitle>
            </CardHeader>
            <CardBody ref={body}>Fixes the build.</CardBody>
            <CardFooter ref={footer}>
                <CardLink
                    href='/release'
                    ref={link}
                >
                    Read more
                </CardLink>
            </CardFooter>
        </Card>
    )

    expect(card.current?.tagName).toBe('SECTION')
    expect(header.current?.tagName).toBe('HEADER')
    expect(title.current?.tagName).toBe('H3')
    expect(body.current?.tagName).toBe('DIV')
    expect(footer.current?.tagName).toBe('FOOTER')
    expect(link.current?.tagName).toBe('A')
})
