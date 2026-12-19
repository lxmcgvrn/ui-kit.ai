'use client'

import { IconAlertTriangle, IconCircleCheck, IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

import { DemoContainer } from './demo-container'

export function DemoAlert() {
    return (
        <DemoContainer className='flex flex-col gap-4'>
            <Alert
                icon={<IconInfoCircle />}
                text='You do not have any active subscriptions.'
            />
            <Alert
                icon={<IconAlertTriangle />}
                intent='error'
                text='Your last payment was unsuccessful.'
            />
            <Alert
                icon={<IconAlertTriangle />}
                intent='warning'
                text='Your subscription will expire in 3 days.'
            />
            <Alert
                icon={<IconCircleCheck />}
                intent='success'
                text='Your payment was successful.'
            />
        </DemoContainer>
    )
}
