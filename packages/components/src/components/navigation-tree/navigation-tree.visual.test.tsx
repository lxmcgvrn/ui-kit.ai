import { test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import NavigationTreeDefault from './examples/default'
import NavigationTreeNested from './examples/nested'

test.each(COLOR_SCHEMES)('focus ring on an item, in %s', async (scheme) => {
    const card = await renderCard(<NavigationTreeDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`navigation-tree/default/focus-item-${scheme}`)
})

test.each(COLOR_SCHEMES)('the item that folds over the current page, in %s', async (scheme) => {
    const card = await renderCard(<NavigationTreeNested />, scheme)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await card.toMatchScreenshot(`navigation-tree/nested/folded-item-${scheme}`)
})
