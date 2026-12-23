import { IconSearchOff } from '@tabler/icons-react'
import { Button, EmptyState } from '@ui-kit.ai/components'

export default function EmptyStateDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <EmptyState
                actions={[
                    <Button
                        key='secondary'
                        variant='secondary'
                    >
                        Clear search
                    </Button>,
                    <Button
                        key='primary'
                        variant='primary'
                    >
                        Browse all
                    </Button>,
                ]}
                body='Try another word, or browse them all.'
                icon={<IconSearchOff />}
                title='No components found'
            />
        </div>
    )
}
