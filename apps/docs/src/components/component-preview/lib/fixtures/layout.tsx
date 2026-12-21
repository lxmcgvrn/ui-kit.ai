import { Button } from '@ui-kit.ai/components'

export default function Layout() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button variant='primary'>Save</Button>
            <Button variant='secondary'>Cancel</Button>
        </div>
    )
}
