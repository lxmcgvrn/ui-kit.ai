'use client'

import { Alert } from '@ui-kit.ai/components'
import { LucideAlertTriangle, LucideCheckCircle, LucideInfo } from 'lucide-react'

import { DemoContainer } from './demo-container'

export function DemoAlert() {
    return (
        <DemoContainer className='flex flex-col gap-4'>
            <Alert
                icon={<LucideInfo />}
                text='You do not have any active subscriptions.'
            />
            <Alert
                icon={<LucideAlertTriangle />}
                intent='error'
                text='Your last payment was unsuccessful.'
            />
            <Alert
                icon={<LucideAlertTriangle />}
                intent='warning'
                text='Your subscription will expire in 3 days.'
            />
            <Alert
                icon={<LucideCheckCircle />}
                intent='success'
                text='Your payment was successful.'
            />
        </DemoContainer>
    )
}
