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
                        Secondary
                    </Button>,
                    <Button
                        key='primary'
                        variant='primary'
                    >
                        Primary
                    </Button>,
                ]}
                icon={<IconInfoCircle />}
                text='You do not have any active subscriptions.'
            />
        </div>
    )
}
