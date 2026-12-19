import { Alert } from '@ui-kit.ai/components'
import { LucideInfo } from 'lucide-react'

export default function AlertIntentError() {
    return (
        <Alert
            icon={<LucideInfo />}
            intent='error'
            text='You do not have any active subscriptions.'
        />
    )
}
