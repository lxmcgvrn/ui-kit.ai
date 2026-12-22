'use client'

import type { ForwardedRef } from 'react'
import type {
    DisclosurePanelProps as RACDisclosurePanelProps,
    DisclosureProps as RACDisclosureProps,
} from 'react-aria-components'

import { IconChevronRight } from '@tabler/icons-react'
import {
    Disclosure as RACDisclosure,
    DisclosurePanel as RACDisclosurePanel,
} from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { Button, type ButtonProps } from '../button/button'

/* -----------------------------------------------------------------------------
 * Disclosure
 * ---------------------------------------------------------------------------*/

export interface DisclosureProps extends RACDisclosureProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode Disclosure} is a section of content that expands and collapses when a user presses its button.
 *
 * @see https://react-aria.adobe.com/Disclosure
 */
export function Disclosure({ children, className, ...props }: DisclosureProps) {
    return (
        <RACDisclosure
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group flex w-full flex-col gap-2',
                    typeof className === 'function' ? className(renderProps) : className
                )
            }
        >
            {children}
        </RACDisclosure>
    )
}
Disclosure.displayName = 'Disclosure'

/* -----------------------------------------------------------------------------
 * DisclosurePanel
 * ---------------------------------------------------------------------------*/

export interface DisclosurePanelProps extends RACDisclosurePanelProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode DisclosurePanel} holds the content of a {@linkcode Disclosure}, shown while it's expanded.
 */
export function DisclosurePanel({ children, className, ...props }: DisclosurePanelProps) {
    return (
        <RACDisclosurePanel
            {...props}
            className={(renderProps) =>
                twMerge(
                    'text-sm',
                    typeof className === 'function' ? className(renderProps) : className
                )
            }
        >
            {children}
        </RACDisclosurePanel>
    )
}
DisclosurePanel.displayName = 'DisclosurePanel'

/* -----------------------------------------------------------------------------
 * DisclosureButton
 * ---------------------------------------------------------------------------*/

export interface DisclosureButtonProps extends ButtonProps {}

/**
 * {@linkcode DisclosureButton} expands and collapses a {@linkcode Disclosure}, with a chevron that turns with it.
 */
export function DisclosureButton({
    children,
    className,
    variant = 'tertiary',
    ...props
}: DisclosureButtonProps) {
    return (
        <Button
            {...props}
            className={(renderProps) =>
                twMerge(
                    'w-full justify-start',
                    typeof className === 'function' ? className(renderProps) : className
                )
            }
            slot='trigger'
            slotLeft={
                <IconChevronRight
                    aria-hidden
                    className='group-expanded:rotate-90 transition-transform ease-out'
                />
            }
            variant={variant}
        >
            {children}
        </Button>
    )
}
DisclosureButton.displayName = 'DisclosureButton'
