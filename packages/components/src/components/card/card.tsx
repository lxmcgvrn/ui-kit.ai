import type { ComponentProps, HTMLProps } from 'react'

import { composeRenderProps, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { cardStyles } from '../../styles/card'
import { Heading } from '../heading/heading'

/* -------------------------------------------------------------------------------------------------
 * Card
 * -----------------------------------------------------------------------------------------------*/

export interface CardProps extends HTMLProps<HTMLElement> {}

/** A Card is a container that groups and organizes content in a consistent manner. */
export function Card(props: CardProps) {
  return (
    <section
      {...props}
      className={cardStyles({ className: props.className })}
    />
  )
}
Card.displayName = 'Card'

/* -------------------------------------------------------------------------------------------------
 * Card link
 * -----------------------------------------------------------------------------------------------*/

export interface CardLinkProps extends ComponentProps<typeof RACLink> {}

/** A {@link Card} that navigates to another page when pressed. */
export function CardLink(props: CardLinkProps) {
  return (
    <RACLink
      {...props}
      className={composeRenderProps(props.className, (className) =>
        // eslint-disable-next-line no-restricted-syntax -- The shadow lifts with the border on hover.
        twMerge(cardStyles(), 'hover:border-neutral-a5 transition-[border-color,box-shadow] hover:shadow-md', className)
      )}
    />
  )
}
CardLink.displayName = 'CardLink'

/* -------------------------------------------------------------------------------------------------
 * Card header
 * -----------------------------------------------------------------------------------------------*/

export interface CardHeaderProps extends HTMLProps<HTMLElement> {}

/** A CardHeader is a container for the title of the card. */
export function CardHeader(props: CardHeaderProps) {
  return (
    <header
      {...props}
      className={twMerge('my-4 px-4', props.className)}
      data-component='header'
    />
  )
}
CardHeader.displayName = 'CardHeader'

/* -------------------------------------------------------------------------------------------------
 * Card title
 * -----------------------------------------------------------------------------------------------*/

export interface CardTitleProps extends Omit<ComponentProps<typeof Heading>, 'level' | 'slot'> {}

/** A heading element that displays the card's title. */
export function CardTitle(props: CardTitleProps) {
  return (
    <Heading
      {...props}
      className={twMerge('mb-0 truncate text-base', props.className)}
      level={3}
      slot='title'
    />
  )
}
CardTitle.displayName = 'CardTitle'

/* -------------------------------------------------------------------------------------------------
 * Card description
 * -----------------------------------------------------------------------------------------------*/

export interface CardDescriptionProps extends Omit<ComponentProps<'span'>, 'slot'> {}

/** A CardDescription is an element used to add extra context to a card. */
export function CardDescription(props: CardDescriptionProps) {
  return (
    <span
      {...props}
      className={twMerge('text-neutral-11 truncate text-base', props.className)}
      slot='description'
    />
  )
}
CardDescription.displayName = 'CardDescription'

/* -------------------------------------------------------------------------------------------------
 * Card body
 * -----------------------------------------------------------------------------------------------*/

export interface CardBodyProps extends HTMLProps<HTMLDivElement> {}

/** A CardBody is a container for the main content of the card. */
export function CardBody(props: CardBodyProps) {
  return (
    <div
      {...props}
      className={twMerge('my-4 px-4 text-base', props.className)}
    />
  )
}
CardBody.displayName = 'CardBody'

/* -------------------------------------------------------------------------------------------------
 * Card footer
 * -----------------------------------------------------------------------------------------------*/

export interface CardFooterProps extends HTMLProps<HTMLElement> {}

/** Holds actions or supplementary information for the card. */
export function CardFooter(props: CardFooterProps) {
  return (
    <footer
      {...props}
      className={twMerge('my-4 flex items-center px-4', props.className)}
    />
  )
}
CardFooter.displayName = 'CardFooter'
