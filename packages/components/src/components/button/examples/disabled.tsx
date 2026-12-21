import { Button } from '@ui-kit.ai/components'

export default function ButtonDisabled() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button
                isDisabled
                variant='primary'
            >
                Primary
            </Button>
            <Button
                isDisabled
                variant='secondary'
            >
                Secondary
            </Button>
            <Button
                isDisabled
                variant='tertiary'
            >
                Tertiary
            </Button>
        </div>
    )
}
