'use client'

import {
    NavigationTree,
    NavigationTreeHeader,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
    NavigationTreeSection,
} from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'

import { hrefs } from '../lib/hrefs'
import { usePages } from './providers/pages-provider'
import { Sidebar } from './sidebar'

const GETTING_STARTED = [
    { href: hrefs.docs.getting_started.introduction, title: 'Introduction' },
    { href: hrefs.docs.getting_started.installation, title: 'Installation' },
    { href: hrefs.docs.getting_started.theme, title: 'Theme' },
]

/** Links to every page of the docs. */
export function SideNav() {
    return (
        <Sidebar
            aria-label='Docs'
            className='hidden px-3 md:block'
        >
            <NavigationTree
                aria-label='Pages'
                selectedRoute={usePathname()}
            >
                <NavigationTreeSection>
                    <NavigationTreeHeader>Getting started</NavigationTreeHeader>
                    {GETTING_STARTED.map(renderPage)}
                </NavigationTreeSection>
                <NavigationTreeSection>
                    <NavigationTreeHeader>Components</NavigationTreeHeader>
                    {usePages().map(renderPage)}
                </NavigationTreeSection>
            </NavigationTree>
        </Sidebar>
    )
}

function renderPage({ href, title }: { href: string; title: string }) {
    return (
        <NavigationTreeItem
            href={href}
            key={href}
            textValue={title}
        >
            <NavigationTreeItemContent>
                <NavigationTreeItemLink>{title}</NavigationTreeItemLink>
            </NavigationTreeItemContent>
        </NavigationTreeItem>
    )
}
