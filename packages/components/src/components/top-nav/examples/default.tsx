import { IconBrandGithub } from '@tabler/icons-react'
import { Link, LinkButton, TopNav } from '@ui-kit.ai/components'

export default function TopNavDefault() {
    return (
        <div
            className='w-full'
            data-example-layout
        >
            <TopNav>
                <div className='flex items-center gap-4'>
                    <Link href='#'>Docs</Link>
                    <Link href='#'>Components</Link>
                    <Link href='#'>Theme</Link>
                </div>
                <LinkButton
                    aria-label='GitHub'
                    href='#'
                    isIcon
                    variant='tertiary'
                >
                    <IconBrandGithub />
                </LinkButton>
            </TopNav>
        </div>
    )
}
