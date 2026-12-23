'use client'

import { IconAlertTriangle, IconCircleCheck, IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

import { DemoContainer } from './demo-container'

export function DemoAlert() {
    return (
        <DemoContainer className='flex flex-col gap-4'>
            <Alert
                icon={<IconInfoCircle />}
                text='Version 2.0 is available.'
            />
            <Alert
                icon={<IconAlertTriangle />}
                intent='error'
                text='Your package could not be published.'
            />
            <Alert
                icon={<IconAlertTriangle />}
                intent='warning'
                text='This package is deprecated.'
            />
            <Alert
                icon={<IconCircleCheck />}
                intent='success'
                text='Your package is published.'
            />
        </DemoContainer>
    )
}
