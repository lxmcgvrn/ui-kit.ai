import { IconCircleCheck } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentSuccess() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconCircleCheck />}
                intent='success'
                text='Your package is published.'
            />
        </div>
    )
}
