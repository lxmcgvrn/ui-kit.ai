import { IconBrandNpm, IconBrandPython, IconBrandRust, IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, SearchField, Select, SelectButton } from '@ui-kit.ai/components'

export default function FieldGroupSelectSearchField() {
    return (
        <div
            className='m-auto w-full max-w-sm'
            data-example-layout
        >
            <FieldGroup>
                <Select
                    aria-label='Ecosystem'
                    className='w-auto shrink-0'
                    defaultValue='npm'
                    items={[
                        { icon: <IconBrandNpm />, id: 'npm', textValue: 'npm' },
                        { icon: <IconBrandPython />, id: 'pypi', textValue: 'PyPI' },
                        { icon: <IconBrandRust />, id: 'crates', textValue: 'crates.io' },
                    ]}
                >
                    <SelectButton />
                </Select>
                <SearchField aria-label='Package'>
                    <Input
                        icon={<IconSearch />}
                        placeholder='Search packages...'
                    />
                </SearchField>
            </FieldGroup>
        </div>
    )
}
