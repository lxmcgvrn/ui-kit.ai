import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, Kbd, SearchField } from '@ui-kit.ai/components'

export default function FieldGroupTextFieldKbd() {
    return (
        <FieldGroup>
            <SearchField aria-label='Search'>
                <Input
                    icon={<IconSearch />}
                    isBorderless
                    placeholder='Search...'
                />
            </SearchField>
            <Kbd className='mr-1.5'>/</Kbd>
        </FieldGroup>
    )
}
