import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentSuccess() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconInfoCircle />}
                intent='success'
                text='You do not have any active subscriptions.'
            />
        </div>
    )
}
