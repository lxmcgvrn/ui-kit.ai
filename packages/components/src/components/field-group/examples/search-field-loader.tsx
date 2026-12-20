import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, Loader, SearchField } from '@ui-kit.ai/components'

export default function FieldGroupSearchFieldLoader() {
    return (
        <SearchField
            aria-label='Search issues'
            defaultValue='flaky test'
        >
            <FieldGroup>
                <Input icon={<IconSearch />} />
                <Loader className='mr-2' />
            </FieldGroup>
        </SearchField>
    )
}
