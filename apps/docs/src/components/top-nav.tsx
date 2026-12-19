'use client'

import type { ComponentProps } from 'react'

import { Link, LinkButton, TopNav as UIKitTopNav } from '@ui-kit.ai/components'
import { Github } from 'lucide-react'

import { hrefs } from '../lib/hrefs'
import { DocsSearchDialog } from './docs-search-dialog'

export function TopNav() {
    return (
        <UIKitTopNav>
            <div className='flex items-center gap-6'>
                <Link
                    className='text-hi-contrast hover:text-lo-contrast flex items-center gap-1 font-semibold !no-underline
                        transition-colors'
                    href='/'
                >
                    ❖ ui-kit.ai
                </Link>
                <div className='hidden items-center gap-4 md:flex'>
                    <TopNavLink href={hrefs.docs.getting_started.introduction}>Docs</TopNavLink>
                    <TopNavLink href={hrefs.docs.components}>Components</TopNavLink>
                    <TopNavLink href={hrefs.theme}>Theme</TopNavLink>
                </div>
                {/* <Tag className='h-5 text-xs px-1.5'>v{packageJson.version}</Tag> */}
            </div>
            <div className='flex items-center justify-between gap-1'>
                <DocsSearchDialog />
                <LinkButton
                    href={hrefs.githubUrl}
                    isIcon
                    target='_blank'
                    variant='tertiary'
                >
                    {/* eslint-disable-next-line @typescript-eslint/no-deprecated */}
                    <Github />
                </LinkButton>
                {/* <Button
                        isIcon
                        variant='tertiary'
                    >
                        <Sun />
                    </Button> */}
            </div>
        </UIKitTopNav>
    )
}

function TopNavLink(props: ComponentProps<typeof Link>) {
    return (
        <Link
            {...props}
            className='text-hi-contrast hover:text-lo-contrast text-sm !no-underline transition-colors'
        />
    )
}
