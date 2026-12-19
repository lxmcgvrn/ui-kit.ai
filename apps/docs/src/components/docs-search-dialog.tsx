import type { OptionsSchema } from '@ui-kit.ai/components'

import {
    Autocomplete,
    Button,
    Dialog,
    DialogContent,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    DialogTrigger,
    EmptyState,
    Input,
    Menu,
    SearchField,
    useKbd,
} from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'
import { useState } from 'react'

import { usePages } from './providers/pages-provider'

export function DocsSearchDialog() {
    const items: OptionsSchema<'listbox'>[] = usePages().map((page) => ({
        className: 'mb-2',
        description: page.descriptionText,
        href: page.href,
        id: page.title,
        textValue: page.title,
    }))
    const [isOpen, setIsOpen] = useState(false)
    const handleOpenChange = (open: boolean) => {
        setIsOpen(open)
    }

    useKbd([
        ['Command+K', () => setIsOpen((prev) => !prev)],
        ['Control+K', () => setIsOpen((prev) => !prev)],
    ])

    return (
        <DialogTrigger
            isOpen={isOpen}
            onOpenChange={handleOpenChange}
        >
            <Button
                className='h-7! px-2 rounded-full justify-between shadow-none'
                variant='secondary'
            >
                <LucideSearch className='text-lo-contrast' />
                <span className='shrink-0 text-lo-contrast text-xs'>⌘K</span>
            </Button>
            <DialogModalOverlay>
                <DialogModal>
                    <Dialog
                        className='md:h-[50vh]! w-full'
                        width='md'
                    >
                        <Autocomplete>
                            <DialogHeader className='border-b border-default p-2'>
                                <SearchField
                                    aria-label='Search...'
                                    autoFocus
                                >
                                    <Input
                                        icon={<LucideSearch />}
                                        isBorderless
                                        placeholder='Search...'
                                    />
                                </SearchField>
                            </DialogHeader>
                            <DialogContent className='p-2'>
                                <Menu
                                    items={items}
                                    renderEmptyState={() => (
                                        <div className='h-dvh md:h-[calc(50vh-4rem)] flex items-center justify-between'>
                                            <EmptyState
                                                body='Try searching for something else.'
                                                className=''
                                                icon={<LucideSearch />}
                                                title='No results found'
                                            />
                                        </div>
                                    )}
                                />
                            </DialogContent>
                        </Autocomplete>
                    </Dialog>
                </DialogModal>
            </DialogModalOverlay>
        </DialogTrigger>
    )
}
