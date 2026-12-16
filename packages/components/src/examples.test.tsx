import type { ComponentType } from 'react'

import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/inter/opsz-italic.css'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import './examples.test.css'

const examples = import.meta.glob<{ default: ComponentType }>('./components/*/examples/*.tsx', {
    eager: true,
})

// Each example is compared with its baselines in `__screenshots__`, which also
// give the docs their cards: `<component>/default/<scheme>.png`.
const cases = Object.entries(examples).flatMap(([file, { default: Example }]) =>
    ['light', 'dark'].map((scheme) => ({
        Example,
        name: `${file.replace(/^\.\/components\/|examples\/|\.tsx$/g, '')}/${scheme}`,
        scheme,
    }))
)

test.each(cases)('$name', async ({ Example, name, scheme }) => {
    document.documentElement.style.colorScheme = scheme
    const screen = await render(
        <div
            className={`bg-base-raised relative isolate flex h-[270px] w-[480px] items-center-safe justify-center px-12 py-6
                after:absolute after:inset-3 after:-z-10
                after:bg-[radial-gradient(var(--theme-default-bg-tint)_1px,transparent_1px)]
                after:[background-size:16px_16px]`}
            data-testid='card'
        >
            <Example />
        </div>
    )
    const card = screen.getByTestId('card')
    await expect.element(card).toBeVisible()

    if (import.meta.env.VISUAL_REGRESSION !== '1') return
    await document.fonts.ready
    // Code is plain until its language loads.
    await expect
        .poll(() => card.element().querySelector('[class*=language-]:not(:has(span))'))
        .toBeNull()
    await expect.element(card).toMatchScreenshot(name)
})

// `VISUAL_REGRESSION=1` covers this itself: it reports or creates missing baselines.
test.skipIf(import.meta.env.VISUAL_REGRESSION === '1')('baselines match the examples', () => {
    const baselines = Object.keys(import.meta.glob('../__screenshots__/*/*/*.png'))
    const expected = cases.map(({ name }) => `../__screenshots__/${name}.png`)
    expect(baselines.sort()).toEqual(expected.sort())
})
