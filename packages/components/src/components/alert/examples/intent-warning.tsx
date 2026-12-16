'use client'

import { Alert } from '@ui-kit.ai/components'
import { InfoIcon } from 'lucide-react'

export default function AlertIntentWarning() {
    return (
        <Alert
            icon={<InfoIcon />}
            intent='warning'
            text='You do not have any active subscriptions.'
        />
    )
}
