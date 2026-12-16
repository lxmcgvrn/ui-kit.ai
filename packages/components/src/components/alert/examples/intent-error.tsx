'use client'

import { Alert } from '@ui-kit.ai/components'
import { InfoIcon } from 'lucide-react'

export default function AlertIntentError() {
    return (
        <Alert
            icon={<InfoIcon />}
            intent='error'
            text='You do not have any active subscriptions.'
        />
    )
}
