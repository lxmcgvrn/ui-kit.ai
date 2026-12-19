'use client'

import type { HeadingProps as AriaHeadingProps } from 'react-aria-components'

import { Heading as AriaHeading } from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

const heading = tv({
    variants: {
        level: {
            1: 'text-3xl font-bold',
            2: 'text-2xl font-bold',
            3: 'text-xl font-semibold',
            4: 'text-lg font-semibold',
            5: 'text-base font-semibold',
            6: 'text-base font-semibold',
        },
    },
})

export interface HeadingProps extends Omit<AriaHeadingProps, 'level'> {
    /**
     * The heading's level, from `h1` to `h6`.
     */
    level?: 1 | 2 | 3 | 4 | 5 | 6
}

/**
 * {@linkcode Heading} titles a section of a page, as an `h1` to an `h6`, in the library's title font and type scale.
 */
export function Heading({ level = 3, ...props }: HeadingProps) {
    return (
        <AriaHeading
            {...props}
            className={twMerge(heading({ level }), 'text-hi-contrast mb-4', props.className)}
            level={level}
        />
    )
}
Heading.displayName = 'Heading'
