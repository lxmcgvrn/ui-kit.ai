'use client'

import type {
    DisclosurePanelProps as RACDisclosurePanelProps,
    DisclosureProps as RACDisclosureProps,
} from 'react-aria-components'

import { ChevronRightIcon } from 'lucide-react'
import {
    Disclosure as RACDisclosure,
    DisclosurePanel as RACDisclosurePanel,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { Button, type ButtonProps } from '../button/button'

export interface DisclosureProps extends RACDisclosureProps {}

/**
 * A disclosure is a collapsible section of content. It is composed of a a header with a heading and trigger button, and a panel that contains the content.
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

export interface DisclosurePanelProps extends RACDisclosurePanelProps {}

/**
 * A {@linkcode DisclosurePanel} provides the content for a disclosure.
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

export interface DisclosureButtonProps extends ButtonProps {}

/**
 * The button that expands and collapses a {@linkcode Disclosure}, with a chevron that turns with it.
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
                <ChevronRightIcon className='group-expanded:rotate-90 transition-transform ease-out' />
            }
            variant={variant}
        >
            {children}
        </Button>
    )
}
DisclosureButton.displayName = 'DisclosureButton'
