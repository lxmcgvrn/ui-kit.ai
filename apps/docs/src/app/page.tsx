import type { LucideProps } from 'lucide-react'
import type { ReactNode } from 'react'

import {
    FieldGroup,
    Heading,
    Input,
    LinkButton,
    Markdown,
    TextField,
    TextFieldCopyButton,
} from '@ui-kit.ai/components'
import {
    LucideBlocks,
    LucideChevronRight,
    LucideCode,
    LucideDownload,
    LucideMoonStar,
    LucidePalette,
    LucidePersonStanding,
    LucideZap,
} from 'lucide-react'
import { tv, twMerge } from 'tailwind-variants'

import { AllComponentsCards } from '../components/all-components-cards'
import { HomepageHero } from '../components/homepage-hero'
import { hrefs } from '../lib/hrefs'
import { getComponentPages } from '../lib/pages'

const COMPONENTS_COUNT = getComponentPages().length

export default function Home() {
    return (
        <main className={pageStyles()}>
            <HomepageSection className='grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 items-center'>
                <div>
                    <HeroContent />
                    <HeroCtaPrimary className='mt-6' />
                </div>

                <HomepageHero className='hidden md:block' />
            </HomepageSection>
            <HomepageSection className='flex flex-col justify-center relative'>
                <Heading className='text-5xl font-bold tracking-tight mb-12'>
                    Everything you need...
                </Heading>
                <div className='grid grid-cols-1 gap-8 md:grid-cols-4 items-start'>
                    <HomepageCard
                        description="Quickly customize your app's look & feel with our [theme editor](/theme)."
                        gradientClassName='from-0% via-30% to-200%'
                        icon={LucidePalette}
                        title='Themeable'
                    />
                    <HomepageCard
                        description='Simple component APIs that you can combine into powerful features.'
                        gradientClassName='from-0% via-20% to-166%'
                        icon={LucideBlocks}
                        title='Composable'
                    />
                    <HomepageCard
                        description='Built with [React Aria](https://react-aria.adobe.com), the foremost accessibility-first UI primitives library.'
                        gradientClassName='from-0% via-10% to-133%'
                        icon={LucidePersonStanding}
                        title='Accessible'
                    />
                    <HomepageCard
                        description='Thoroughly documented with [examples](/docs/components/alert).'
                        gradientClassName='from-0% via-0% to-100%'
                        icon={LucideCode}
                        title='Developer experience'
                    />
                    {/* Row 2 */}
                    <HomepageCard
                        description='Automatic light/dark mode support for all custom themes.'
                        gradientClassName='from-0% via-40% to-233%'
                        icon={LucideMoonStar}
                        title='Dark mode'
                    />
                    <HomepageCard
                        description='Start building straight away with a single [`npm install`](/docs/getting-started/installation).'
                        gradientClassName='from-0% via-30% to-200%'
                        icon={LucideDownload}
                        title='Simple installation'
                    />
                    <HomepageCard
                        description='Tree-shakeable, small footprint and minimal runtime overhead.'
                        gradientClassName='from-0% via-20% to-166%'
                        icon={LucideZap}
                        title='Performant'
                    />
                </div>
            </HomepageSection>
            <HomepageSection>
                <Heading className='text-5xl font-bold tracking-tight mb-12'>
                    {COMPONENTS_COUNT} beautifully designed components...
                </Heading>
                <div className='grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch'>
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
        'before:from-(--theme-error-bg-tint)',
        'before:via-(--theme-info-bg-tint) before:via-40%',
        'before:to-(--theme-default-bg-base) before:to-70%',
    ],
})

function HeroContent() {
    return (
        <>
            <Heading
                className='text-5xl md:text-6xl font-bold tracking-tight mb-6'
                level={1}
            >
                Beautiful UI components
                <br />
                for
                <span className={gradientTextStyles()}>
                    {' '}
                    AI-powered
                </span>{' '}
                apps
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
        <div className={twMerge('flex gap-2 w-min', className)}>
            <LinkButton
                className='h-10!'
                href={hrefs.docs.getting_started.installation}
                slotRight={<LucideChevronRight />}
            >
                Get started
            </LinkButton>
            <TextField
                className='min-w-46 shrink-0 hidden md:block'
                isReadOnly
                value='npm i @ui-kit.ai/components'
            >
                <FieldGroup className='h-10!'>
                    <Input
                        className='font-mono'
                        isBorderless
                    />
                    <TextFieldCopyButton className='size-7.5!' />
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
    icon: React.ForwardRefExoticComponent<
        Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
    >
    title: string
}) {
    return (
        <section>
            <div
                className={cardIconStyles({ className: gradientClassName })}
            >
                <Icon
                    className='size-8 *:stroke-[1.5] text-accent'
                    nonScalingStroke
                />
            </div>
            <Heading
                className='text-xl font-bold text-hi-contrast mb-2'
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
        'border-default rounded-xl shadow-xl',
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
                'mx-auto max-w-7xl px-6 min-h-[calc(100dvh-3rem)] relative',
                className
            )}
        >
            {children}
        </section>
    )
}
