'use client'

import { Input } from '@ui-kit.ai/components'
import { SearchIcon } from 'lucide-react'

export default function InputDefault() {
    return (
        <Input
            icon={<SearchIcon />}
            placeholder='This is a placeholder'
        />
    )
}
