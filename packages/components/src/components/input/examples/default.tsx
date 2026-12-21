import { IconSearch } from '@tabler/icons-react'
import { Input } from '@ui-kit.ai/components'

export default function InputDefault() {
    return (
        <Input
            icon={<IconSearch />}
            placeholder='This is a placeholder'
        />
    )
}
