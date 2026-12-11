import type { ReactNode } from 'react'
import type {
  HeaderProps as RACHeaderProps,
  MenuItemProps as RACMenuItemProps,
  MenuProps as RACMenuProps,
  MenuSectionProps as RACMenuSectionProps,
  MenuTriggerProps as RACMenuTriggerProps,
  SubmenuTriggerProps as RACSubmenuTriggerProps,
} from 'react-aria-components'

import { LucideChevronRight } from 'lucide-react'
import {
  composeRenderProps,
  Header as RACHeader,
  Menu as RACMenu,
  MenuItem as RACMenuItem,
  MenuSection as RACMenuSection,
  MenuTrigger as RACMenuTrigger,
  SubmenuTrigger as RACSubmenuTrigger,
  Text as RACText,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import {
  optionDescriptionStyles,
  optionEndStyles,
  optionIconStyles,
  optionLabelStyles,
  optionListStyles,
  optionSectionHeaderStyles,
  optionSectionStyles,
  optionsScrollAreaStyles,
  optionStyles,
  optionTextStyles,
} from '../../styles/option'
import { CheckboxIndicator } from '../checkbox/checkbox'
import { ScrollArea } from '../scroll-area/scroll-area'

/* -------------------------------------------------------------------------------------------------
 * Menu
 * -----------------------------------------------------------------------------------------------*/

export interface MenuProps<T extends object = object> extends RACMenuProps<T> {}

/**
 * A menu displays a list of actions or options that a user can choose.
 * @remarks Compose `MenuItem`s as children, or render one per entry in `items`.
 */
export function Menu<T extends object>(props: MenuProps<T>) {
  return (
    <ScrollArea className={optionsScrollAreaStyles()}>
      <RACMenu
        {...props}
        className={composeRenderProps(props.className, (className) => optionListStyles({ className }))}
      />
    </ScrollArea>
  )
}
Menu.displayName = 'Menu'

/* -------------------------------------------------------------------------------------------------
 * Menu item
 * -----------------------------------------------------------------------------------------------*/

export interface MenuItemProps<T extends object = object> extends Omit<RACMenuItemProps<T>, 'children' | 'render'> {
  children?: ReactNode

  /** Secondary text under the label. */
  description?: ReactNode

  /** Decorative icon before the label. */
  icon?: ReactNode

  /** Colors the item red, for an action that deletes or can't be undone. */
  isDestructive?: boolean
}

/**
 * An action or option in a `Menu`, selected with a background or a checkbox.
 * @remarks Single selection shows the background; `multiple`, the checkbox.
 */
export function MenuItem<T extends object>({ children, description, icon, isDestructive, ...props }: MenuItemProps<T>) {
  return (
    <RACMenuItem
      {...props}
      className={composeRenderProps(props.className, (className, { selectionMode }) =>
        optionStyles({ className, isDestructive, selectionMode })
      )}
      textValue={props.textValue ?? (typeof children === 'string' ? children : undefined)}
    >
      {({ hasSubmenu, isDisabled, isHovered, isSelected, selectionMode }) => (
        <>
          {icon == null ? null : (
            <span
              className={optionIconStyles({ isDestructive })}
              data-option-icon
            >
              {icon}
            </span>
          )}
          <span className={optionTextStyles()}>
            <RACText
              className={optionLabelStyles()}
              slot='label'
            >
              {children}
            </RACText>
            {description == null ? null : (
              <RACText
                className={optionDescriptionStyles({ isDestructive })}
                slot='description'
              >
                {description}
              </RACText>
            )}
          </span>
          {hasSubmenu || selectionMode === 'multiple' ? (
            <span
              className={optionEndStyles()}
              data-option-end
            >
              {hasSubmenu ? (
                <LucideChevronRight />
              ) : (
                <CheckboxIndicator
                  isDisabled={isDisabled}
                  isHovered={isHovered}
                  isSelected={isSelected}
                />
              )}
            </span>
          ) : null}
        </>
      )}
    </RACMenuItem>
  )
}
MenuItem.displayName = 'MenuItem'

/* -------------------------------------------------------------------------------------------------
 * Menu section
 * -----------------------------------------------------------------------------------------------*/

export interface MenuSectionProps<T extends object = object> extends RACMenuSectionProps<T> {}

/** Groups related items in a `Menu`. Start it with a `MenuSectionHeader`. */
export function MenuSection<T extends object>(props: MenuSectionProps<T>) {
  return (
    <RACMenuSection
      {...props}
      className={twMerge(optionSectionStyles(), props.className)}
    />
  )
}
MenuSection.displayName = 'MenuSection'

/* -------------------------------------------------------------------------------------------------
 * Menu section header
 * -----------------------------------------------------------------------------------------------*/

export interface MenuSectionHeaderProps extends RACHeaderProps {}

/** The heading of a `MenuSection`. */
export function MenuSectionHeader(props: MenuSectionHeaderProps) {
  return (
    <RACHeader
      {...props}
      className={twMerge(optionSectionHeaderStyles(), props.className)}
    />
  )
}
MenuSectionHeader.displayName = 'MenuSectionHeader'

/* -------------------------------------------------------------------------------------------------
 * Submenu trigger
 * -----------------------------------------------------------------------------------------------*/

export interface SubmenuTriggerProps extends RACSubmenuTriggerProps {}

/**
 * Opens a nested menu. Children: a `MenuItem`, then a `Popover` with a `Menu`.
 * @see https://react-spectrum.adobe.com/react-aria/Menu#submenus
 */
export function SubmenuTrigger(props: SubmenuTriggerProps) {
  return <RACSubmenuTrigger {...props} />
}
SubmenuTrigger.displayName = 'SubmenuTrigger'

/* -------------------------------------------------------------------------------------------------
 * Menu decorative section
 * -----------------------------------------------------------------------------------------------*/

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

/* -------------------------------------------------------------------------------------------------
 * Menu trigger
 * -----------------------------------------------------------------------------------------------*/

export interface MenuTriggerProps extends RACMenuTriggerProps {}

/**
 * A `Trigger` component, for use with a `Menu` component.
 * @see https://react-spectrum.adobe.com/react-aria/Menu#menutrigger
 */
export function MenuTrigger(props: MenuTriggerProps) {
  return <RACMenuTrigger {...props} />
}
MenuTrigger.displayName = 'MenuTrigger'
