'use client'

import { Input } from '@ui-kit.ai/components'

export default function InputInvalid() {
    return (
        <Input
            aria-invalid
            placeholder='This is a placeholder'
        />
    )
}
