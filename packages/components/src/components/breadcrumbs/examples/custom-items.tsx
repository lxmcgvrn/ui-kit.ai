import { IconHome } from '@tabler/icons-react'
import { Breadcrumb, Breadcrumbs } from '@ui-kit.ai/components'

export default function BreadcrumbsCustomItems() {
    return (
        <Breadcrumbs>
            <Breadcrumb
                aria-label='Home'
                href='#'
            >
                <IconHome className='size-4' />
            </Breadcrumb>
            <Breadcrumb href='#'>Components</Breadcrumb>
            <Breadcrumb>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
    )
}
