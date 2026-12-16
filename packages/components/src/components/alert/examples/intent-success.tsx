'use client'

import { Alert } from '@ui-kit.ai/components'
import { InfoIcon } from 'lucide-react'

export default function AlertIntentSuccess() {
    return (
        <Alert
            icon={<InfoIcon />}
            intent='success'
            text='You do not have any active subscriptions.'
        />
    )
}
