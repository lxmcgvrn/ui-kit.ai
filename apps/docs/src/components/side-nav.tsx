'use client'

import { NavigationTree, NavigationTreeItem } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'

import { hrefs } from '../lib/hrefs'
import { usePages } from './providers/pages-provider'
import { Sidebar } from './sidebar'

/** Links to every page of the docs. */
export function SideNav() {
    return (
        <Sidebar
            aria-label='Docs'
            className='hidden px-4 md:block'
        >
            <NavigationTree
                aria-label='Pages'
                defaultExpandedKeys={['getting-started', 'components']}
                selectedRoute={usePathname()}
            >
                <NavigationTreeItem
                    id='getting-started'
                    title='Getting started'
                    variant='category'
                >
                    <NavigationTreeItem
                        href={hrefs.docs.getting_started.introduction}
                        title='Introduction'
                    />
                    <NavigationTreeItem
                        href={hrefs.docs.getting_started.installation}
                        title='Installation'
                    />
                    <NavigationTreeItem
                        href={hrefs.docs.getting_started.theme}
                        title='Theme'
                    />
                </NavigationTreeItem>
                <NavigationTreeItem
                    id='components'
                    title='Components'
                    variant='category'
                >
                    {usePages().map(({ href, title }) => (
                        <NavigationTreeItem
                            href={href}
                            key={href}
                            title={title}
                        />
                    ))}
                </NavigationTreeItem>
            </NavigationTree>
        </Sidebar>
    )
}
