import { Input } from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'

export default function InputIcon() {
    return (
        <Input
            icon={<LucideSearch />}
            placeholder='This is a placeholder'
        />
    )
}
