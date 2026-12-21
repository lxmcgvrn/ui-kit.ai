import { Breadcrumb, Breadcrumbs } from '@ui-kit.ai/components'

export default function BreadcrumbsCustomItems() {
    return (
        <Breadcrumbs>
            <Breadcrumb href='#'>
                <span className='flex items-center gap-1'>
                    <span>🏠</span>
                    <span>Home</span>
                </span>
            </Breadcrumb>
            <Breadcrumb href='#'>
                <span className='flex items-center gap-1'>
                    <span>📦</span>
                    <span>Products</span>
                </span>
            </Breadcrumb>
            <Breadcrumb>
                <span className='flex items-center gap-1'>
                    <span>📄</span>
                    <span>Current Page</span>
                </span>
            </Breadcrumb>
        </Breadcrumbs>
    )
}
