import { Button, DialogTrigger, useKbd } from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'

const DocsSearchDialog = lazy(() => import('./docs-search-dialog'))

/** The button that opens search. The dialog's code loads when it first opens. */
export function DocsSearch() {
    const [isOpen, setIsOpen] = useState<boolean>()

    useKbd([
        ['Command+K', () => setIsOpen((prev) => prev !== true)],
        ['Control+K', () => setIsOpen((prev) => prev !== true)],
    ])

    return (
        <DialogTrigger
            isOpen={isOpen === true}
            onOpenChange={setIsOpen}
        >
            <Button
                aria-label='Search'
                className='h-7! justify-between rounded-full px-2 shadow-none'
                variant='secondary'
            >
                <LucideSearch className='text-lo-contrast' />
                <span className='text-lo-contrast shrink-0 text-xs'>⌘K</span>
            </Button>
            {/* Stays once opened, so that it can animate out. */}
            {isOpen != null && (
                <Suspense>
                    <DocsSearchDialog />
                </Suspense>
            )}
        </DialogTrigger>
    )
}
