import { IconSearchOff } from '@tabler/icons-react'
import { Button, EmptyState } from '@ui-kit.ai/components'

export default function EmptyStateDefault() {
    return (
        <EmptyState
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
            body='This is the body'
            icon={<IconSearchOff />}
            title='This is the title'
        />
    )
}
