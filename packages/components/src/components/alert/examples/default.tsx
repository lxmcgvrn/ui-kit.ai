import { IconInfoCircle } from '@tabler/icons-react'
import { Alert } from '@ui-kit.ai/components'

export default function AlertDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                icon={<IconInfoCircle />}
                text='Version 2.0 is available.'
            />
        </div>
    )
}
