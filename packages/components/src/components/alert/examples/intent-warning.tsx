import { Alert } from '@ui-kit.ai/components'
import { LucideInfo } from 'lucide-react'

export default function AlertIntentWarning() {
    return (
        <Alert
            icon={<LucideInfo />}
            intent='warning'
            text='You do not have any active subscriptions.'
        />
    )
}
