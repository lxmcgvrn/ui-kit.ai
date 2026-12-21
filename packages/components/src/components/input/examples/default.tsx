import { IconSearch } from '@tabler/icons-react'
import { Input } from '@ui-kit.ai/components'

export default function InputDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Input
                icon={<IconSearch />}
                placeholder='This is a placeholder'
            />
        </div>
    )
}
