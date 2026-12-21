'use client'

import { Button } from '@ui-kit.ai/components'
import { useState } from 'react'

export default function State() {
    const [count, setCount] = useState(0)

    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Button
                onPress={() => setCount(count + 1)}
                variant='primary'
            >
                {count}
            </Button>
        </div>
    )
}
