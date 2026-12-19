import { Breadcrumb, Breadcrumbs } from '@ui-kit.ai/components'
import { LucideHouse } from 'lucide-react'

export default function BreadcrumbsCustomItems() {
    return (
        <Breadcrumbs>
            <Breadcrumb
                aria-label='Home'
                href='#'
            >
                <LucideHouse className='size-4' />
            </Breadcrumb>
            <Breadcrumb href='#'>Products</Breadcrumb>
            <Breadcrumb>Current page</Breadcrumb>
        </Breadcrumbs>
    )
}
