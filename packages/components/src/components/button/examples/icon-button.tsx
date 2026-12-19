import { IconStar } from '@tabler/icons-react'
import { Button } from '@ui-kit.ai/components'

export default function ButtonIconButton() {
    return (
        <div className='flex gap-2'>
            <Button
                aria-label='button'
                isIcon
                variant='primary'
            >
                <IconStar />
            </Button>
            <Button
                aria-label='button'
                isIcon
                variant='secondary'
            >
                <IconStar />
            </Button>
            <Button
                aria-label='button'
                isIcon
                variant='tertiary'
            >
                <IconStar />
            </Button>
        </div>
    )
}
