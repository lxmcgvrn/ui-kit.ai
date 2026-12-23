import { Breadcrumb, Breadcrumbs } from '@ui-kit.ai/components'

export default function BreadcrumbsLongPath() {
    return (
        <Breadcrumbs>
            <Breadcrumb href='#'>Home</Breadcrumb>
            <Breadcrumb href='#'>Docs</Breadcrumb>
            <Breadcrumb href='#'>Theme</Breadcrumb>
            <Breadcrumb href='#'>Colors</Breadcrumb>
            <Breadcrumb>Accent</Breadcrumb>
        </Breadcrumbs>
    )
}
