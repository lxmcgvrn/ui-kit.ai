import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { ListBox } from '../list-box/list-box'
import { SearchField } from '../search-field/search-field'
import { Autocomplete, type AutocompleteProps } from './autocomplete'

const autocomplete = (props?: Partial<AutocompleteProps>) => (
    <Autocomplete {...props}>
        <SearchField aria-label='Search' />
        <ListBox
            aria-label='Fruit'
            items={[
                { id: 'acai', textValue: 'Açaí' },
                { id: 'pear', textValue: 'Pear' },
            ]}
        />
    </Autocomplete>
)

test('lists the options that contain what is typed, whatever its case and accents', async () => {
    const screen = await render(autocomplete())
    await expect.element(screen.getByRole('option')).toHaveLength(2)

    await screen.getByRole('searchbox').fill('CAI')

    await expect.element(screen.getByRole('option', { name: 'Açaí' })).toBeVisible()
    await expect.element(screen.getByRole('option', { name: 'Pear' })).not.toBeInTheDocument()
})

test('lists the options its own `filter` keeps', async () => {
    const screen = await render(
        autocomplete({ filter: (textValue, inputValue) => textValue.startsWith(inputValue) })
    )

    await screen.getByRole('searchbox').fill('ea')
    await expect.element(screen.getByRole('option')).not.toBeInTheDocument()

    await screen.getByRole('searchbox').fill('Pe')
    await expect.element(screen.getByRole('option', { name: 'Pear' })).toBeVisible()
})
