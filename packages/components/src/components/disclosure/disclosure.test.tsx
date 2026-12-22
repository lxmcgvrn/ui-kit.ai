import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Disclosure, DisclosureButton, DisclosurePanel } from './disclosure'

const children = (
    <>
        <DisclosureButton>Details</DisclosureButton>
        <DisclosurePanel>Fixes the build.</DisclosurePanel>
    </>
)

test('shows and hides its panel when its button is pressed', async () => {
    const onExpandedChange = vi.fn()
    const screen = await render(
        <Disclosure onExpandedChange={onExpandedChange}>{children}</Disclosure>
    )
    const button = screen.getByRole('button', { name: 'Details' })
    await expect.element(button).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByText('Fixes the build.')).not.toBeVisible()

    await button.click()
    await expect.element(button).toHaveAttribute('aria-expanded', 'true')
    await expect.element(screen.getByText('Fixes the build.')).toBeVisible()
    expect(onExpandedChange).toHaveBeenLastCalledWith(true)

    await button.click()
    await expect.element(screen.getByText('Fixes the build.')).not.toBeVisible()
    expect(onExpandedChange).toHaveBeenLastCalledWith(false)
})

test('starts open with `defaultExpanded`', async () => {
    const screen = await render(<Disclosure defaultExpanded>{children}</Disclosure>)

    await expect.element(screen.getByText('Fixes the build.')).toBeVisible()
})

test("can't be opened when disabled", async () => {
    const screen = await render(<Disclosure isDisabled>{children}</Disclosure>)

    await expect.element(screen.getByRole('button')).toBeDisabled()
})

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <Disclosure
            className='gap-4'
            data-testid='disclosure'
            defaultExpanded
        >
            <DisclosureButton className='w-fit'>Details</DisclosureButton>
            <DisclosurePanel
                className='text-lg'
                data-testid='panel'
            >
                Fixes the build.
            </DisclosurePanel>
        </Disclosure>
    )

    await expect.element(screen.getByTestId('disclosure')).toHaveClass('gap-4')
    await expect.element(screen.getByTestId('disclosure')).not.toHaveClass('gap-2')
    await expect.element(screen.getByRole('button')).toHaveClass('w-fit')
    await expect.element(screen.getByRole('button')).not.toHaveClass('w-full')
    await expect.element(screen.getByTestId('panel')).toHaveClass('text-lg')
    await expect.element(screen.getByTestId('panel')).not.toHaveClass('text-sm')
})

test("gives each part's state to a `className` that is a function", async () => {
    const screen = await render(
        <Disclosure
            className={({ isExpanded }) => (isExpanded ? 'on' : 'off')}
            data-testid='disclosure'
            defaultExpanded
        >
            <DisclosureButton className={({ isDisabled }) => (isDisabled ? 'off' : 'on')}>
                Details
            </DisclosureButton>
            <DisclosurePanel
                className={({ isFocusVisibleWithin }) => (isFocusVisibleWithin ? 'off' : 'on')}
                data-testid='panel'
            >
                Fixes the build.
            </DisclosurePanel>
        </Disclosure>
    )

    await expect.element(screen.getByTestId('disclosure')).toHaveClass('on')
    await expect.element(screen.getByRole('button')).toHaveClass('on')
    await expect.element(screen.getByTestId('panel')).toHaveClass('on')
})

test('gives refs to each of its parts', async () => {
    const disclosure = createRef<HTMLDivElement>()
    const button = createRef<HTMLButtonElement>()
    const panel = createRef<HTMLDivElement>()

    await render(
        <Disclosure ref={disclosure}>
            <DisclosureButton ref={button}>Details</DisclosureButton>
            <DisclosurePanel ref={panel}>Fixes the build.</DisclosurePanel>
        </Disclosure>
    )

    expect(disclosure.current?.tagName).toBe('DIV')
    expect(button.current?.tagName).toBe('BUTTON')
    expect(panel.current?.tagName).toBe('DIV')
})
