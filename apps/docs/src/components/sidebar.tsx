import type { ComponentProps } from 'react'

import { twMerge } from 'tailwind-variants'

export function Sidebar({ className, ...props }: ComponentProps<'nav'>) {
    return (
        <nav
            {...props}
            className={twMerge(
                'sticky top-12 h-[calc(100dvh-3rem)] min-w-0 scrollbar-thin overflow-y-auto px-5 py-6',
                className
            )}
        />
    )
}
