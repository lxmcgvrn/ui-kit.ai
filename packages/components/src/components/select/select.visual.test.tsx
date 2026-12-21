import { test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import SelectDefault from './examples/default'

test.each(COLOR_SCHEMES)('focus ring on its button, in %s', async (scheme) => {
    const card = await renderCard(<SelectDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`select/default/focus-button-${scheme}`)
})

test.each(COLOR_SCHEMES)('keyboard focus on its selected option, in %s', async (scheme) => {
    const card = await renderCard(<SelectDefault />, scheme)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}{Enter}')
    await card.toMatchScreenshot(`select/default/focus-selected-option-${scheme}`)
})
