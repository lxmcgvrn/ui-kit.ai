import { test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import ListBoxDefault from './examples/default'

test.each(COLOR_SCHEMES)('focus ring on an option, in %s', async (scheme) => {
    const card = await renderCard(<ListBoxDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`list-box/default/focus-option-${scheme}`)
})
