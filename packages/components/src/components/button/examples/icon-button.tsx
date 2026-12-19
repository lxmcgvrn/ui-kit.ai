import { Button } from '@ui-kit.ai/components'
import { LucideStar } from 'lucide-react'

export default function ButtonIconButton() {
    return (
        <Button
            aria-label='Favorite'
            isIcon
        >
            <LucideStar />
        </Button>
    )
}
