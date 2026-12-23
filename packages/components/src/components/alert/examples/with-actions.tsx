import { IconInfoCircle } from '@tabler/icons-react'
import { Alert, Button } from '@ui-kit.ai/components'

export default function AlertWithActions() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Alert
                actions={[
                    <Button
                        key='secondary'
                        variant='secondary'
                    >
                        Dismiss
                    </Button>,
                    <Button
                        key='primary'
                        variant='primary'
                    >
                        Update
                    </Button>,
                ]}
                icon={<IconInfoCircle />}
                text='Version 2.0 is out.'
            />
        </div>
    )
}
