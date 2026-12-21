import { IconStar } from '@tabler/icons-react'
import { Button } from '@ui-kit.ai/components'

export default function ButtonIconButton() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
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
