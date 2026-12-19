'use client'

import type { ComponentProps } from 'react'

import { Link, LinkButton, TopNav as UIKitTopNav } from '@ui-kit.ai/components'
import { tv } from 'tailwind-variants'

import { hrefs } from '../lib/hrefs'
import { DocsSearch } from './docs-search'
import { GithubIcon } from './github-icon'

export function TopNav() {
    return (
        <UIKitTopNav>
            <div className='flex items-center gap-6'>
                <Link
                    className={homeLinkStyles()}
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
                <DocsSearch />
                <LinkButton
                    aria-label='GitHub'
                    href={hrefs.githubUrl}
                    isIcon
                    target='_blank'
                    variant='tertiary'
                >
                    <GithubIcon />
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

const homeLinkStyles = tv({
    base: [
        'flex items-center gap-1',
        'font-semibold no-underline!',
        'text-hi-contrast hover:text-lo-contrast transition-colors',
    ],
})

function TopNavLink(props: ComponentProps<typeof Link>) {
    return (
        <Link
            {...props}
            className={navLinkStyles()}
        />
    )
}

const navLinkStyles = tv({
    base: [
        'text-sm no-underline!',
        'text-hi-contrast hover:text-lo-contrast transition-colors',
    ],
})
