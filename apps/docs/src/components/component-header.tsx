import { Button, Heading, LinkButton, Markdown } from '@ui-kit.ai/components'
import { BookOpenIcon, CopyIcon, FileTextIcon, FolderCodeIcon } from 'lucide-react'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { hrefs } from '../lib/hrefs'
import { getComponentPages } from '../lib/pages'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')

/** A component page's title and description, with links to its code and docs. */
export function ComponentHeader({ name }: { name: string }) {
    const page = getComponentPages().find(({ slug }) => slug === name)
    if (page == null) throw new Error(`There is no page for ${name}`)

    const source = readFileSync(path.join(COMPONENTS, name, `${name}.tsx`), 'utf8')
    // Wraps React Aria's component of the same name, such as `TextField as RACTextField`.
    const isFromReactAria = new RegExp(
        `import \\{[^}]*\\b${page.title}\\b[^}]*\\} from 'react-aria-components'`
    ).test(source)

    return (
        <header className='mb-8'>
            <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
                <Heading
                    className='mb-0'
                    level={1}
                >
                    {page.title}
                </Heading>
                {/* Not wired up yet: it will copy the page's Markdown. */}
                <Button variant='secondary'>
                    <CopyIcon />
                    Copy page
                </Button>
            </div>
            <Markdown className='mt-4'>{page.description}</Markdown>
            {/* The negative margin lines the first icon up with the text above. */}
            <div className='mt-2 -ml-4 flex flex-wrap items-center'>
                <LinkButton
                    href={hrefs.githubComponentUrl(name)}
                    target='_blank'
                    variant='tertiary'
                >
                    <FolderCodeIcon />
                    Source
                </LinkButton>
                {isFromReactAria && (
                    <LinkButton
                        href={`https://react-aria.adobe.com/${page.title}`}
                        target='_blank'
                        variant='tertiary'
                    >
                        <BookOpenIcon />
                        React Aria
                    </LinkButton>
                )}
                <LinkButton
                    href={`${hrefs.component(name)}.md`}
                    target='_blank'
                    variant='tertiary'
                >
                    <FileTextIcon />
                    Markdown
                </LinkButton>
            </div>
        </header>
    )
}
