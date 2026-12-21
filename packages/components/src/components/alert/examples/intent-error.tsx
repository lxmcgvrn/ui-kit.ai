import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentError() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconInfoCircle />}
                intent='error'
                text='You do not have any active subscriptions.'
            />
        </div>
    )
}
