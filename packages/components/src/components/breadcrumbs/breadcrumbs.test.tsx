import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Breadcrumb, Breadcrumbs } from './breadcrumbs'

test('calls `onClick` once', async () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault())
    const screen = await render(
        <Breadcrumbs>
            <Breadcrumb
                href='/docs'
                onClick={onClick}
            >
                Docs
            </Breadcrumb>
            <Breadcrumb>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )

    await screen.getByRole('link', { name: 'Docs' }).click()
    expect(onClick).toHaveBeenCalledTimes(1)
})
