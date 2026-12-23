import { CardBody, CardLink, CardTitle, Markdown } from '@ui-kit.ai/components'
import Image, { type StaticImageData } from 'next/image'

import { getComponentPages, type Page } from '../lib/pages'

interface ScreenshotModule {
    default: StaticImageData
}

export function AllComponentsCards() {
    return (
        <>
            {getComponentPages().map((page) => (
                <CardLink
                    className='group bg-transparent border-none rounded-none shadow-none!'
                    href={page.href}
                    key={page.slug}
                >
                    <div className='overflow-hidden rounded-lg border border-default group-hover:border-field transition-colors'>
                        <Screenshot page={page} />
                    </div>
                    <CardBody className='p-0'>
                        <CardTitle className='mb-2 group-hover:underline decoration-dotted'>
                            {page.title}
                        </CardTitle>
                        {/* The card is a link, so its description has none. */}
                        <Markdown options={{ disallowedElements: ['a'], unwrapDisallowed: true }}>
                            {page.description}
                        </Markdown>
                    </CardBody>
                </CardLink>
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
                alt={page.title}
                className='not-dark:hidden ease-out'
                src={images.dark}
            />
            <Image
                alt={page.title}
                className='dark:hidden ease-in-out'
                src={images.light}
            />
        </>
    )
}
