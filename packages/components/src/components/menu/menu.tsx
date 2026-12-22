'use client'

import type { ForwardedRef, ReactNode } from 'react'
import type {
    MenuProps as RACMenuProps,
    MenuTriggerProps as RACMenuTriggerProps,
} from 'react-aria-components'

import { Menu as RACMenu, MenuTrigger as RACMenuTrigger } from 'react-aria-components'

import type { OptionsSchema } from '../../types/options'
import type { Popover } from '../popover/popover'

import { OptionRenderer } from '../options/options'

/* -----------------------------------------------------------------------------
 * Menu
 * ---------------------------------------------------------------------------*/

export interface MenuProps<T extends OptionsSchema<'menu'>> extends Omit<
    RACMenuProps<T>,
    'children' | 'className'
> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
    /**
     * Whether to show a checkmark next to the selected options.
     */
    showCheckmarkOnSelected?: boolean
}

/**
 * {@linkcode Menu} shows a list of actions or options for a user to choose from, usually opened in a
 * {@linkcode Popover}.
 *
 * @see https://react-aria.adobe.com/Menu
 */
export function Menu<T extends OptionsSchema<'menu'>>({
    showCheckmarkOnSelected = true,
    ...props
}: MenuProps<T>) {
    return (
        <RACMenu
            {...props}
            className='max-h-[inherit] scrollbar-thin overflow-auto p-1 outline-0
                [clip-path:inset(0_0_0_0_round_.25rem)]'
        >
            {(renderProps) => (
                <OptionRenderer<'menu'>
                    {...renderProps}
                    showCheckmarkOnSelected={showCheckmarkOnSelected}
                    type='menu'
                />
            )}
        </RACMenu>
    )
}
Menu.displayName = 'Menu'

/* -----------------------------------------------------------------------------
 * MenuDecorativeSection
 * ---------------------------------------------------------------------------*/

export interface MenuDecorativeSectionProps {
    /**
     * The section's content.
     */
    children: ReactNode
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode MenuDecorativeSection} holds content in a menu's {@linkcode Popover} that isn't an action, such as a
 * heading. Put it in the {@linkcode Popover}, outside the {@linkcode Menu}.
 */
export function MenuDecorativeSection(props: MenuDecorativeSectionProps) {
    return (
        <div
            className='p-1'
            {...props}
        />
    )
}
MenuDecorativeSection.displayName = 'MenuDecorativeSection'

/* -----------------------------------------------------------------------------
 * MenuTrigger
 * ---------------------------------------------------------------------------*/

export interface MenuTriggerProps extends RACMenuTriggerProps {
    /**
     * The element that opens the menu, and the menu.
     */
    children: ReactNode
}

/**
 * {@linkcode MenuTrigger} opens a {@linkcode Menu} when its trigger is pressed.
 */
export function MenuTrigger(props: MenuTriggerProps) {
    return <RACMenuTrigger {...props} />
}
MenuTrigger.displayName = 'MenuTrigger'
