import type { OptionsSchema } from '@ui-kit.ai/components'

import {
    Autocomplete,
    Dialog,
    DialogContent,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    EmptyState,
    Input,
    Menu,
    SearchField,
} from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'

import { usePages } from './providers/pages-provider'

export default function DocsSearchDialog() {
    const items: OptionsSchema<'listbox'>[] = usePages().map((page) => ({
        className: 'mb-2',
        description: page.descriptionText,
        href: page.href,
        id: page.title,
        textValue: page.title,
    }))

    return (
        <DialogModalOverlay>
            <DialogModal>
                <Dialog
                    className='w-full md:h-[50vh]!'
                    width='md'
                >
                    <Autocomplete>
                        <DialogHeader className='border-default border-b p-2'>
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
                                    <div className='flex h-dvh items-center justify-between md:h-[calc(50vh-4rem)]'>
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
    )
}
