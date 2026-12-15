import * as components from '@ui-kit.ai/storybook'

import { ComponentDocsPageContent } from './_components/page-content'

export function generateStaticParams() {
    return Object.keys(components).map((component) => ({
        component: component,
    }))
}

export default async function Page({
    params,
}: {
    params: Promise<{ component: keyof typeof components }>
}) {
    const { component } = await params
    return <ComponentDocsPageContent component={component} />
}
