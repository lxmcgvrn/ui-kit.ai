import type { ComponentType } from 'react'

import { test } from 'vitest'
import { page } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from './test/screenshot'

const examples = import.meta.glob<{ default: ComponentType }>('./components/*/examples/*.tsx', {
    eager: true,
})

// These start closed, so that they don't take over their page in the docs, but
// their button alone says little.
const OPEN_WITH_BUTTON = /^(menu\/|popover\/default\/)/

// Each example is compared with its baselines in `__screenshots__`, which also
// give the docs their cards: `<component>/default/<scheme>.png`.
const cases = Object.entries(examples).flatMap(([file, { default: Example }]) =>
    COLOR_SCHEMES.map((scheme) => ({
        Example,
        name: `${file.replace(/(^\.\/components\/)|(examples\/)|(\.tsx$)/g, '')}/${scheme}`,
        scheme,
    }))
)

test.each(cases)('$name', async ({ Example, name, scheme }) => {
    const card = await renderCard(<Example />, scheme)
    if (OPEN_WITH_BUTTON.test(name)) {
        await page.getByRole('button').click()
    }
    await card.toMatchScreenshot(name)
})
