import { Breadcrumb, Breadcrumbs } from '@ui-kit.ai/components'

export default function BreadcrumbsDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Breadcrumbs>
                <Breadcrumb href='#'>Home</Breadcrumb>
                <Breadcrumb href='#'>Products</Breadcrumb>
                <Breadcrumb>Current Page</Breadcrumb>
            </Breadcrumbs>
        </div>
    )
}
