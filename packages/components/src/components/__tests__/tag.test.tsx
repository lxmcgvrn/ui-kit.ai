import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { TagButton, TagLink } from '../tag'

it('applies `size` to `TagButton`', () => {
    const { getByRole } = render(<TagButton size='sm'>Pending</TagButton>)

    expect(getByRole('button')).toHaveClass('h-5')
})

it('applies `size` to `TagLink`', () => {
    const { getByRole } = render(
        <TagLink
            href='/pending'
            size='lg'
        >
            Pending
        </TagLink>
    )

    expect(getByRole('link')).toHaveClass('h-ui-element')
})
