import { test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import FieldGroupDefault from './examples/default'
import FieldGroupSelectTextField from './examples/select-text-field'

test.each(COLOR_SCHEMES)('focus ring around the field it is in, in %s', async (scheme) => {
    const card = await renderCard(<FieldGroupDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`field-group/default/focus-field-${scheme}`)
})

test.each(COLOR_SCHEMES)('focus ring on the first field it joins, in %s', async (scheme) => {
    const card = await renderCard(<FieldGroupSelectTextField />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`field-group/select-text-field/focus-select-${scheme}`)
})

test.each(COLOR_SCHEMES)('focus ring on the second field it joins, in %s', async (scheme) => {
    const card = await renderCard(<FieldGroupSelectTextField />, scheme)
    await userEvent.tab()
    await userEvent.tab()
    await card.toMatchScreenshot(`field-group/select-text-field/focus-input-${scheme}`)
})
