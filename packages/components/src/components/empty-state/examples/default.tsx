import { Button, EmptyState } from '@ui-kit.ai/components'
import { LucideSearchX } from 'lucide-react'

export default function EmptyStateDefault() {
    return (
        <EmptyState
            actions={[
                <Button
                    key='secondary'
                    variant='secondary'
                >
                    Learn more
                </Button>,
                <Button
                    key='primary'
                    variant='primary'
                >
                    Create invoice
                </Button>,
            ]}
            body='They appear here once you send one.'
            icon={<LucideSearchX />}
            title='No invoices yet'
        />
    )
}
