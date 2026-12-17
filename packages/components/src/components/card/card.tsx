import type { ComponentProps, HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Heading } from '../heading/heading'

/**
 * A Card is a container that groups and organizes content in a consistent manner.
 */
export function Card(props: HTMLProps<HTMLElement>) {
    return (
        <section
            {...props}
            className={twMerge(
                'border-default bg-base-raised relative overflow-hidden rounded-lg border shadow-xs',
                props.className
            )}
        />
    )
}
Card.displayName = 'Card'

const cardHeaderStyles = tv({
    base: 'flex items-center justify-between gap-4 px-4',
    defaultVariants: {
        variant: 'default',
    },
    variants: {
        variant: {
            bordered: 'border-default min-h-12 border-b py-2',
            default: 'my-4',
        },
    },
})

/**
 * A CardHeader is a container for the title of the card, with any actions on
 * the right.
 */
export function CardHeader({
    className,
    variant,
    ...props
}: HTMLProps<HTMLElement> & {
    /**
     * The visual style of the header. `bordered` is more compact, with a line
     * below it.
     * @default 'default'
     */
    variant?: 'bordered' | 'default'
}) {
    return (
        <header
            {...props}
            className={cardHeaderStyles({ className, variant })}
            data-component='header'
        />
    )
}
CardHeader.displayName = 'CardHeader'

/**
 * A CardTitle is a heading element that is used to display the title of the card.
 */
export function CardTitle({
    children,
    ...props
}: Omit<ComponentProps<typeof Heading>, 'level' | 'slot'>) {
    return (
        <Heading
            {...props}
            className={twMerge('mb-0 truncate text-base', props.className)}
            level={3}
            slot='title'
        >
            {children}
        </Heading>
    )
}
CardTitle.displayName = 'CardTitle'

/**
 * A CardBody is a container for the main content of the card.
 */
export function CardBody(props: HTMLProps<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={twMerge('my-4 px-4 text-base', props.className)}
        />
    )
}
CardBody.displayName = 'CardBody'

/**
 * A CardFooter is a container for additional actions or information related to the card.
 */
export function CardFooter(props: HTMLProps<HTMLElement>) {
    return (
        <footer
            {...props}
            className={twMerge('my-4 flex items-center px-4', props.className)}
        />
    )
}
CardFooter.displayName = 'CardFooter'
