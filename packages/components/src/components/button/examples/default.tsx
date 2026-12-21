import { Button } from '@ui-kit.ai/components'

export default function ButtonDefault() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button variant='primary'>Primary</Button>
            <Button variant='secondary'>Secondary</Button>
            <Button variant='tertiary'>Tertiary</Button>
        </div>
    )
}
