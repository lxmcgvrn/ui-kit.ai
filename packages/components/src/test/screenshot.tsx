import type { ReactNode } from 'react'

import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/inter/opsz-italic.css'
import { tv } from 'tailwind-variants'
import { expect, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import './screenshot.css'

/**
 * The color schemes each screenshot is taken in.
 */
export const COLOR_SCHEMES = ['light', 'dark'] as const

const cardStyles = tv({
    base: [
        'relative isolate',
        'flex items-center-safe justify-center',
        'h-[270px] w-[480px] px-12 py-6',
        'bg-base-raised',
        // dots
        'after:absolute after:inset-3 after:-z-10',
        'after:bg-[radial-gradient(var(--theme-default-bg-tint-hi-contrast)_1px,transparent_1px)]',
        'after:bg-size-[16px_16px]',
    ],
})

/**
 * Renders its children on a card like the docs' own, in a color scheme. Its
 * `toMatchScreenshot` compares the card with `__screenshots__/<name>.png`.
 * Like the docs, the card centers its children, unless they lay themselves out.
 */
export async function renderCard(children: ReactNode, scheme: (typeof COLOR_SCHEMES)[number]) {
    document.documentElement.style.colorScheme = scheme
    const card = (
        <div
            className={cardStyles()}
            data-testid='card'
        >
            {children}
        </div>
    )
    const screen = await render(card)
    const element = screen.getByTestId('card')
    await expect.element(element).toBeVisible()

    return {
        async toMatchScreenshot(name: string) {
            await document.fonts.ready
            // Wait for anything that loads lazily, then let React show it.
            await vi.dynamicImportSettled()
            await screen.rerender(card)
            await expect.element(element).toMatchScreenshot(name)
        },
    }
}
