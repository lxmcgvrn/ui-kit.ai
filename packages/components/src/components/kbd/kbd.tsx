import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-variants'

export interface KbdProps extends HTMLProps<HTMLDivElement> {}

/**
 * {@linkcode Kbd} shows a keyboard shortcut as a row of keys, such as the one that opens a search dialog.
 */
export function Kbd(props: KbdProps) {
    return (
        <div
            {...props}
            className={twMerge(
                'w-min min-w-5',
                'text-center align-text-bottom',
                'text-xs font-medium whitespace-nowrap',
                'px-1',
                'rounded-sm border border-b-[1.5px]',
                'border-lo-contrast',
                'bg-current/10 text-current/80',
                props.className
            )}
        >
            <span className='block'>{props.children}</span>
        </div>
    )
}
Kbd.displayName = 'Kbd'
