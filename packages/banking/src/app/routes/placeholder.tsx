import { EmptyState, Heading } from '@ui-kit.ai/components'
import { ConstructionIcon } from 'lucide-react'

/** A page the demo names in its nav, but leaves unbuilt. */
export function PlaceholderRoute({ title }: { title: string }) {
    return (
        <>
            <div className='mt-4 px-6'>
                <Heading
                    className='mb-0 text-2xl'
                    level={1}
                >
                    {title}
                </Heading>
            </div>
            <EmptyState
                body='This demo covers accounts and transactions.'
                icon={<ConstructionIcon />}
                title='Not built yet'
            />
        </>
    )
}
