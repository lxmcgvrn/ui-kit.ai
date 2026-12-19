import type { HTMLProps } from 'react'

import { tv, twMerge } from 'tailwind-variants'

import { Heading, type HeadingProps } from '../heading/heading'

/* -----------------------------------------------------------------------------
 * Card
 * ---------------------------------------------------------------------------*/

export interface CardProps extends HTMLProps<HTMLElement> {}

/**
 * {@linkcode Card} groups related content in a framed box, with an optional header, title, body and a footer.
 */
export function Card(props: CardProps) {
    return (
        <section
            {...props}
            className={cardStyles({ className: props.className })}
        />
    )
}
Card.displayName = 'Card'

const cardStyles = tv({
    base: [
        'relative overflow-hidden',
        'border-lo-contrast rounded-lg border',
        'bg-base-raised shadow-xs',
    ],
})

/* -----------------------------------------------------------------------------
 * CardHeader
 * ---------------------------------------------------------------------------*/

export interface CardHeaderProps extends HTMLProps<HTMLElement> {
    /**
     * The header's style. `bordered` is more compact, with a line below it.
     * @default 'default'
     */
    variant?: 'bordered' | 'default'
}

/**
 * {@linkcode CardHeader} is the top of a {@linkcode Card}, which holds its title and any actions.
 */
export function CardHeader({ className, variant, ...props }: CardHeaderProps) {
    return (
        <header
            {...props}
            className={cardHeaderStyles({ className, variant })}
            data-component='header'
        />
    )
}
CardHeader.displayName = 'CardHeader'

const cardHeaderStyles = tv({
    base: 'flex items-center justify-between gap-4 px-4',
    defaultVariants: {
        variant: 'default',
    },
    variants: {
        variant: {
            bordered: 'border-lo-contrast min-h-12 border-b py-2',
            default: 'my-4',
        },
    },
})

/* -----------------------------------------------------------------------------
 * CardTitle
 * ---------------------------------------------------------------------------*/

export interface CardTitleProps extends Omit<HeadingProps, 'level' | 'slot'> {}

/**
 * {@linkcode CardTitle} is the heading of a {@linkcode Card}.
 */
export function CardTitle({ children, ...props }: CardTitleProps) {
    return (
        <Heading
            {...props}
            className={twMerge('mb-0 text-base', props.className)}
            level={3}
            slot='title'
        >
            {children}
        </Heading>
    )
}
CardTitle.displayName = 'CardTitle'

/* -----------------------------------------------------------------------------
 * CardBody
 * ---------------------------------------------------------------------------*/

export interface CardBodyProps extends HTMLProps<HTMLDivElement> {}

/**
 * {@linkcode CardBody} is the main content of a {@linkcode Card}.
 */
export function CardBody(props: CardBodyProps) {
    return (
        <div
            {...props}
            className={twMerge('my-4 px-4 text-sm', props.className)}
        />
    )
}
CardBody.displayName = 'CardBody'

/* -----------------------------------------------------------------------------
 * CardFooter
 * ---------------------------------------------------------------------------*/

export interface CardFooterProps extends HTMLProps<HTMLElement> {}

/**
 * {@linkcode CardFooter} is the bottom of a {@linkcode Card}, which holds actions or more information.
 */
export function CardFooter(props: CardFooterProps) {
    return (
        <footer
            {...props}
            className={twMerge('my-4 flex items-center px-4', props.className)}
        />
    )
}
CardFooter.displayName = 'CardFooter'
