import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, Kbd, SearchField } from '@ui-kit.ai/components'

export default function FieldGroupTextFieldKbd() {
    return (
        <SearchField aria-label='Search'>
            <FieldGroup>
                <Input
                    icon={<IconSearch />}
                    isBorderless
                    placeholder='Search...'
                />
                <Kbd className='mr-1.5'>/</Kbd>
            </FieldGroup>
        </SearchField>
    )
}
