import type { TablerIcon } from '@tabler/icons-react'
import type { ReactNode } from 'react'

import {
    IconAccessible,
    IconBlocks,
    IconBolt,
    IconChevronRight,
    IconCode,
    IconDownload,
    IconMoonStars,
    IconPalette,
} from '@tabler/icons-react'
import {
    FieldGroup,
    Heading,
    Input,
    LinkButton,
    Markdown,
    TextField,
    TextFieldCopyButton,
} from '@ui-kit.ai/components'
import { tv, twMerge } from 'tailwind-variants'

import { AllComponentsCards } from '../components/all-components-cards'
import { HomepageHero } from '../components/homepage-hero'
import { hrefs } from '../lib/hrefs'
import { getComponentPages } from '../lib/pages'

const COMPONENTS_COUNT = getComponentPages().length

export default function Home() {
    return (
        <main className={pageStyles()}>
            <HomepageSection className='grid grid-cols-1 items-center gap-8 md:grid-cols-[3fr_2fr]'>
                <div>
                    <HeroContent />
                    <HeroCtaPrimary className='mt-6' />
                </div>

                <HomepageHero className='hidden md:block' />
            </HomepageSection>
            <HomepageSection className='relative flex flex-col justify-center'>
                <Heading className='mb-12 text-5xl font-bold tracking-tight'>
                    Everything you need...
                </Heading>
                <div className='grid grid-cols-1 items-start gap-8 md:grid-cols-4'>
                    <HomepageCard
                        description="Quickly customize your app's look & feel with our [theme editor](/theme)."
                        gradientClassName='from-0% via-30% to-200%'
                        icon={IconPalette}
                        title='Themeable'
                    />
                    <HomepageCard
                        description='Simple component APIs that you can combine into powerful features.'
                        gradientClassName='from-0% via-20% to-166%'
                        icon={IconBlocks}
                        title='Composable'
                    />
                    <HomepageCard
                        description='Built with [React Aria](https://react-aria.adobe.com), the foremost accessibility-first UI primitives library.'
                        gradientClassName='from-0% via-10% to-133%'
                        icon={IconAccessible}
                        title='Accessible'
                    />
                    <HomepageCard
                        description='Thoroughly documented with [examples](/docs/components/alert).'
                        gradientClassName='from-0% via-0% to-100%'
                        icon={IconCode}
                        title='Developer experience'
                    />
                    {/* Row 2 */}
                    <HomepageCard
                        description='Automatic light/dark mode support for all custom themes.'
                        gradientClassName='from-0% via-40% to-233%'
                        icon={IconMoonStars}
                        title='Dark mode'
                    />
                    <HomepageCard
                        description='Start building straight away with a single [`npm install`](/docs/getting-started/installation).'
                        gradientClassName='from-0% via-30% to-200%'
                        icon={IconDownload}
                        title='Simple installation'
                    />
                    <HomepageCard
                        description='Tree-shakeable, small footprint and minimal runtime overhead.'
                        gradientClassName='from-0% via-20% to-166%'
                        icon={IconBolt}
                        title='Performant'
                    />
                </div>
            </HomepageSection>
            <HomepageSection>
                <Heading className='mb-12 text-5xl font-bold tracking-tight'>
                    {COMPONENTS_COUNT} beautifully designed components...
                </Heading>
                <div className='grid grid-cols-1 items-stretch gap-8 md:grid-cols-3'>
                    <AllComponentsCards />
                </div>
            </HomepageSection>
        </main>
    )
}

const pageStyles = tv({
    base: [
        'before:absolute before:inset-0 before:-z-10 before:h-[200dvh]',
        'before:bg-radial-[at_100%_0%]',
        'before:from-(--theme-error-bg-tint-hi-contrast)',
        'before:via-(--theme-info-bg-tint-hi-contrast) before:via-40%',
        'before:to-(--theme-default-bg-base) before:to-70%',
    ],
})

function HeroContent() {
    return (
        <>
            <Heading
                className='mb-6 text-5xl font-bold tracking-tight md:text-6xl'
                level={1}
            >
                Beautiful UI components
                <br />
                for
                <span className={gradientTextStyles()}> AI-powered</span> apps
            </Heading>
            <p className='mb-2 text-xl text-balance'>
                Professionally designed components, optimized for fast iteration in AI workflows.
                Accessible, customizable, and ready for production.
            </p>
        </>
    )
}

const gradientTextStyles = tv({
    base: [
        'bg-linear-to-br bg-clip-text text-transparent',
        'from-(--theme-error-text-placeholder)',
        'via-(--theme-info-text-lo-contrast)',
        'to-(--theme-info-text-hi-contrast)',
    ],
})

function HeroCtaPrimary({ className }: { className?: string }) {
    return (
        <div className={twMerge('flex w-min gap-2', className)}>
            <LinkButton
                href={hrefs.docs.getting_started.installation}
                slotRight={<IconChevronRight />}
            >
                Get started
            </LinkButton>
            <TextField
                className='hidden min-w-46 shrink-0 md:block'
                isReadOnly
                value='npm i @ui-kit.ai/components'
            >
                <FieldGroup>
                    <Input className='font-mono' />
                    <TextFieldCopyButton />
                </FieldGroup>
            </TextField>
        </div>
    )
}

function HomepageCard({
    description,
    gradientClassName,
    icon: Icon,
    title,
}: {
    description: string
    gradientClassName: string
    icon: TablerIcon
    title: string
}) {
    return (
        <section>
            <div className={cardIconStyles({ className: gradientClassName })}>
                <Icon
                    className='text-accent size-8'
                    stroke={1.25}
                />
            </div>
            <Heading
                className='text-hi-contrast mb-2 text-xl font-bold'
                level={4}
            >
                {title}
            </Heading>
            <Markdown className='text-balance'>{description}</Markdown>
        </section>
    )
}

const cardIconStyles = tv({
    base: [
        'flex items-center justify-center',
        'mb-4 size-16',
        'border-lo-contrast rounded-xl shadow-xl',
        'bg-linear-to-tr',
        'from-(--theme-info-bg-primary)',
        'via-(--theme-info-bg-primary-hover)',
        'to-(--theme-error-bg-primary)',
    ],
})

function HomepageSection({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <section
            className={twMerge(
                'relative mx-auto min-h-[calc(100dvh-3rem)] max-w-7xl px-6',
                className
            )}
        >
            {children}
        </section>
    )
}
