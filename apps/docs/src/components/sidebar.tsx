import type { ComponentProps } from 'react'

import { tv } from 'tailwind-variants'

export function Sidebar({ className, ...props }: ComponentProps<'nav'>) {
    return (
        <nav
            {...props}
            className={sidebarStyles({ className })}
        />
    )
}

const sidebarStyles = tv({
    base: [
        'sticky top-12 h-[calc(100dvh-3rem)] min-w-0',
        'scrollbar-thin overflow-y-auto',
        'px-5 py-6',
    ],
})
