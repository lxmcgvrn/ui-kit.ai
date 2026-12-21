import { IconBrandNpm, IconBrandPython, IconBrandRust, IconSearch } from '@tabler/icons-react'
import {
    FieldGroup,
    FieldGroupSegment,
    Input,
    SearchField,
    Select,
    SelectButton,
} from '@ui-kit.ai/components'

export default function FieldGroupSelectSearchField() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <FieldGroup>
                <FieldGroupSegment>
                    <Select
                        aria-label='Ecosystem'
                        defaultValue='npm'
                        items={[
                            { icon: <IconBrandNpm />, id: 'npm', textValue: 'npm' },
                            { icon: <IconBrandPython />, id: 'pypi', textValue: 'PyPI' },
                            { icon: <IconBrandRust />, id: 'crates', textValue: 'crates.io' },
                        ]}
                    >
                        <SelectButton />
                    </Select>
                </FieldGroupSegment>
                <FieldGroupSegment className='flex-1'>
                    <SearchField aria-label='Package'>
                        <Input
                            icon={<IconSearch />}
                            placeholder='Search packages...'
                        />
                    </SearchField>
                </FieldGroupSegment>
            </FieldGroup>
        </div>
    )
}
