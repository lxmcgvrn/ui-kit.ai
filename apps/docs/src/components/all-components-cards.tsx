import { CardTitle, Link, Markdown } from '@ui-kit.ai/components'
import Image, { type StaticImageData } from 'next/image'

import { getComponentPages, type Page } from '../lib/pages'

interface ScreenshotModule {
    default: StaticImageData
}

export function AllComponentsCards() {
    return (
        <>
            {getComponentPages().map((page) => (
                <div
                    className='group relative'
                    key={page.slug}
                >
                    <div className='overflow-hidden rounded-lg border border-default group-hover:border-field transition-colors'>
                        <Screenshot page={page} />
                    </div>
                    <CardTitle className='mt-4 mb-2 overflow-visible'>
                        {/* Covers the card, so all of it is clickable. */}
                        <Link
                            className='text-hi-contrast no-underline group-hover:underline after:absolute after:inset-0'
                            href={page.href}
                        >
                            {page.title}
                        </Link>
                    </CardTitle>
                    {/* The whole card goes to one page, so its description has no links. */}
                    <Markdown options={{ disallowedElements: ['a'], unwrapDisallowed: true }}>
                        {page.description}
                    </Markdown>
                </div>
            ))}
        </>
    )
}

async function getImages(slug: string) {
    try {
        const [dark, light] = (await Promise.all([
            import(`@ui-kit.ai/components/${slug}/default/dark.png`),
            import(`@ui-kit.ai/components/${slug}/default/light.png`),
        ])) as [ScreenshotModule, ScreenshotModule]

        return { dark: dark.default, light: light.default }
    } catch {
        return null
    }
}

/** A component's default example, or a blank box until it has a screenshot. */
async function Screenshot({ page }: { page: Page }) {
    const images = await getImages(page.slug)
    if (!images) {
        return <div className='aspect-video bg-base-raised' />
    }

    return (
        <>
            <Image
                alt=''
                className='not-dark:hidden ease-out'
                src={images.dark}
            />
            <Image
                alt=''
                className='dark:hidden ease-in-out'
                src={images.light}
            />
        </>
    )
}
