import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, Loader, SearchField } from '@ui-kit.ai/components'

export default function FieldGroupSearchFieldLoader() {
    return (
        <div
            className='m-auto w-full max-w-sm'
            data-example-layout
        >
            <SearchField
                aria-label='Search repositories'
                defaultValue='paperkite'
            >
                <FieldGroup>
                    <Input icon={<IconSearch />} />
                    <Loader className='mr-2' />
                </FieldGroup>
            </SearchField>
        </div>
    )
}
