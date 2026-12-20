'use client'

import { IconStar } from '@tabler/icons-react'
import { Button } from '@ui-kit.ai/components'
import { useRef, useState } from 'react'

export default function ButtonPending() {
    const [isPending, setIsPending] = useState(false)
    const timeout = useRef<number>(undefined)

    const favorite = () => {
        setIsPending(true)
        window.clearTimeout(timeout.current)
        timeout.current = window.setTimeout(() => {
            setIsPending(false)
        }, 1500)
    }

    return (
        <Button
            isPending={isPending}
            onPress={favorite}
            slotLeft={<IconStar />}
        >
            Favorite
        </Button>
    )
}
