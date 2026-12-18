'use client'

import type { ReactNode } from 'react'
import type {
    MenuProps as AriaMenuProps,
    MenuTriggerProps as AriaMenuTriggerProps,
} from 'react-aria-components'

import { Menu as RACMenu, MenuTrigger as RACMenuTrigger } from 'react-aria-components'

import type { OptionsSchema } from '../../types/options'
import type { Popover } from '../popover/popover'

import { OptionRenderer } from '../options/options'

/**
 * A menu displays a list of actions or options that a user can choose.
 */
export function Menu<T extends OptionsSchema<'menu'>>({
    showCheckmarkOnSelected = true,
    ...props
}: Omit<AriaMenuProps<T>, 'children' | 'className'> & {
    /**
     * Whether to show a checkmark next to the selected options.
     */
    showCheckmarkOnSelected?: boolean
}) {
    return (
        <RACMenu
            {...props}
            className='scrollbar-thin max-h-[inherit] overflow-auto p-1 outline outline-0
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

/**
 * Content in a menu's {@linkcode Popover} that isn't an action, such as a heading. Put it in the {@linkcode Popover},
 * outside the {@linkcode Menu}.
 */
export function MenuDecorativeSection(props: {
    /**
     * The section's content.
     */
    children: ReactNode
}) {
    return (
        <div
            className='p-1'
            {...props}
        />
    )
}
MenuDecorativeSection.displayName = 'MenuDecorativeSection'

/**
 * Opens a {@linkcode Menu} when its trigger is pressed.
 */
export function MenuTrigger(props: AriaMenuTriggerProps) {
    return <RACMenuTrigger {...props} />
}
MenuTrigger.displayName = 'MenuTrigger'
