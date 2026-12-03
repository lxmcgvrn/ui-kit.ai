import type { ReactNode } from 'react'
import type { MenuProps as RACMenuProps, MenuTriggerProps as RACMenuTriggerProps } from 'react-aria-components'

import { composeRenderProps, Menu as RACMenu, MenuTrigger as RACMenuTrigger } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { OptionsSchema } from '../lib/types/options'

import { OptionRenderer } from '../lib/options'
import { ScrollArea } from '../scroll-area/scroll-area'

export interface MenuProps<T extends OptionsSchema<'menu'> = OptionsSchema<'menu'>> extends Omit<RACMenuProps<T>, 'children'> {
  /** When `true`, Menu renders a checkmark next to the selected option(s). */
  showCheckmarkOnSelected?: boolean
}

/** A menu displays a list of actions or options that a user can choose. */
export function Menu<T extends OptionsSchema<'menu'>>({ showCheckmarkOnSelected = true, ...props }: MenuProps<T>) {
  return (
    <ScrollArea className='max-h-[inherit] [clip-path:inset(0_0_0_0_round_.25rem)]'>
      <RACMenu
        {...props}
        className={composeRenderProps(props.className, (className) => twMerge('p-1', className))}
      >
        {(renderProps) => (
          <OptionRenderer<'menu'>
            {...renderProps}
            showCheckmarkOnSelected={showCheckmarkOnSelected}
            type='menu'
          />
        )}
      </RACMenu>
    </ScrollArea>
  )
}
Menu.displayName = 'Menu'

/** A non-interactive section inside a `Popover`. */
export function MenuDecorativeSection(props: { children: ReactNode }) {
  return (
    <div
      className='p-1'
      {...props}
    />
  )
}
MenuDecorativeSection.displayName = 'MenuDecorativeSection'

export interface MenuTriggerProps extends RACMenuTriggerProps {}

/**
 * A `Trigger` component, for use with a `Menu` component.
 * @see https://react-spectrum.adobe.com/react-aria/Menu#menutrigger
 */
export function MenuTrigger(props: MenuTriggerProps) {
  return <RACMenuTrigger {...props} />
}
MenuTrigger.displayName = 'MenuTrigger'
