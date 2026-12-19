import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentSuccess() {
    return (
        <Alert
            icon={<IconInfoCircle />}
            intent='success'
            text='You do not have any active subscriptions.'
        />
    )
}
