import { IconDots } from '@tabler/icons-react'
import { test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import { Button } from '../button/button'
import { Tag } from '../tag/tag'
import NavigationTreeDefault from './examples/default'
import NavigationTreeNested from './examples/nested'
import {
    NavigationTree,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
} from './navigation-tree'

test.each(COLOR_SCHEMES)('focus on an item, in %s', async (scheme) => {
    const card = await renderCard(<NavigationTreeDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`navigation-tree/default/focus-item-${scheme}`)
})

test.each(COLOR_SCHEMES)('the item that folds over the current page, in %s', async (scheme) => {
    const card = await renderCard(<NavigationTreeNested />, scheme)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ArrowUp}')
    await card.toMatchScreenshot(`navigation-tree/nested/folded-item-${scheme}`)
})

test.each(COLOR_SCHEMES)('focus on an item that holds other components, in %s', async (scheme) => {
    const card = await renderCard(
        <NavigationTree
            aria-label='Repository'
            className='w-3xs'
        >
            <NavigationTreeItem
                href='#issues'
                textValue='Issues'
            >
                <NavigationTreeItemContent>
                    <NavigationTreeItemLink>
                        Issues
                        <Tag>New</Tag>
                        <span className='text-lo-contrast ml-auto text-xs'>12</span>
                    </NavigationTreeItemLink>
                    <Button
                        aria-label='More'
                        isIcon
                        variant='tertiary'
                    >
                        <IconDots />
                    </Button>
                </NavigationTreeItemContent>
            </NavigationTreeItem>
        </NavigationTree>,
        scheme
    )
    await userEvent.tab()
    await card.toMatchScreenshot(`navigation-tree/composed/focus-item-${scheme}`)
})
