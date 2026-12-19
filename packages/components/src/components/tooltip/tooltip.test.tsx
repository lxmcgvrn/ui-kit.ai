import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Tooltip, TooltipInfoButton, TooltipTrigger } from './tooltip'

test('describes its info button', async () => {
    const screen = await render(
        <TooltipTrigger defaultOpen>
            <TooltipInfoButton />
            <Tooltip>Only you can see this</Tooltip>
        </TooltipTrigger>
    )

    await expect
        .element(screen.getByRole('button', { name: 'More information' }))
        .toHaveAccessibleDescription('Only you can see this')
})
