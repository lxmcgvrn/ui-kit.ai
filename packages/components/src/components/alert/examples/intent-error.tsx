import { IconAlertCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentError() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconAlertCircle />}
                intent='error'
                text='Your package could not be published.'
            />
        </div>
    )
}
