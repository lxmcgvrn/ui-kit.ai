import { Button, Kbd } from '@ui-kit.ai/components'

export default function KbdInButton() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Button slotRight={<Kbd>C</Kbd>}>Create</Button>
        </div>
    )
}
