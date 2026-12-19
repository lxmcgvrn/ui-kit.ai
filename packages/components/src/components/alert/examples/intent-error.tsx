import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentError() {
    return (
        <Alert
            icon={<IconInfoCircle />}
            intent='error'
            text='You do not have any active subscriptions.'
        />
    )
}
