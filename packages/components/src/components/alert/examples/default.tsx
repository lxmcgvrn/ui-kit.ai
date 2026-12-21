import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Alert
                icon={<IconInfoCircle />}
                text='You do not have any active subscriptions.'
            />
        </div>
    )
}
