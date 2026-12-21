import { Button } from '@ui-kit.ai/components'

export default function ButtonIntentError() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button
                intent='error'
                variant='primary'
            >
                Primary
            </Button>
            <Button
                intent='error'
                variant='secondary'
            >
                Secondary
            </Button>
            <Button
                intent='error'
                variant='tertiary'
            >
                Tertiary
            </Button>
        </div>
    )
}
