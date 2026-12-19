import { Alert } from '@ui-kit.ai/components'
import { LucideInfo } from 'lucide-react'

export default function AlertIntentSuccess() {
    return (
        <Alert
            icon={<LucideInfo />}
            intent='success'
            text='You do not have any active subscriptions.'
        />
    )
}
