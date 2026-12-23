import { IconAlertTriangle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentWarning() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconAlertTriangle />}
                intent='warning'
                text='This package is deprecated.'
            />
        </div>
    )
}
