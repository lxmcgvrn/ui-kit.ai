import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertIntentWarning() {
    return (
        <Alert
            icon={<IconInfoCircle />}
            intent='warning'
            text='You do not have any active subscriptions.'
        />
    )
}
