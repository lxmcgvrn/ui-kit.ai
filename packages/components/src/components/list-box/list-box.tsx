import type { ReactNode } from 'react'
import type {
  HeaderProps as RACHeaderProps,
  ListBoxItemProps as RACListBoxItemProps,
  ListBoxProps as RACListBoxProps,
  ListBoxSectionProps as RACListBoxSectionProps,
} from 'react-aria-components'

import {
  composeRenderProps,
  Header as RACHeader,
  ListBox as RACListBox,
  ListBoxItem as RACListBoxItem,
  ListBoxSection as RACListBoxSection,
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
 * List box
 * -----------------------------------------------------------------------------------------------*/

export interface ListBoxProps<T extends object = object> extends Omit<RACListBoxProps<T>, 'layout' | 'orientation'> {}

/**
 * A list of options, one or more of them selectable.
 * @remarks Compose `ListBoxItem`s as children, or render one per entry in `items`.
 */
export function ListBox<T extends object>({ className, ...props }: ListBoxProps<T>) {
  return (
    <ScrollArea className={optionsScrollAreaStyles()}>
      <RACListBox
        {...props}
        className={composeRenderProps(className, (className) => optionListStyles({ className }))}
      />
    </ScrollArea>
  )
}
ListBox.displayName = 'ListBox'

/* -------------------------------------------------------------------------------------------------
 * List box item
 * -----------------------------------------------------------------------------------------------*/

export interface ListBoxItemProps<T extends object = object> extends Omit<RACListBoxItemProps<T>, 'children' | 'render'> {
  children?: ReactNode

  /** Secondary text under the label. */
  description?: ReactNode

  /** Decorative icon before the label. */
  icon?: ReactNode

  /** Colors the item red, for an option that deletes or can't be undone. */
  isDestructive?: boolean
}

/**
 * An option in a `ListBox`, selected with a background or a checkbox.
 * @remarks Single selection shows the background; `multiple`, the checkbox.
 */
export function ListBoxItem<T extends object>(props: ListBoxItemProps<T>) {
  const { children, description, icon, isDestructive } = props

  return (
    <RACListBoxItem
      // Passes `icon` on too, so `SelectButton` can show the picked option's icon.
      {...props}
      className={composeRenderProps(props.className, (className, { selectionMode }) =>
        optionStyles({ className, isDestructive, selectionMode })
      )}
      textValue={props.textValue ?? (typeof children === 'string' ? children : undefined)}
    >
      {({ isDisabled, isHovered, isSelected, selectionMode }) => (
        <>
          {icon != null && (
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
            {description != null && (
              <RACText
                className={optionDescriptionStyles({ isDestructive })}
                slot='description'
              >
                {description}
              </RACText>
            )}
          </span>
          {selectionMode === 'multiple' && (
            <span
              className={optionEndStyles()}
              data-option-end
            >
              <CheckboxIndicator
                isDisabled={isDisabled}
                isHovered={isHovered}
                isSelected={isSelected}
              />
            </span>
          )}
        </>
      )}
    </RACListBoxItem>
  )
}
ListBoxItem.displayName = 'ListBoxItem'

/* -------------------------------------------------------------------------------------------------
 * List box section
 * -----------------------------------------------------------------------------------------------*/

export interface ListBoxSectionProps<T extends object = object> extends RACListBoxSectionProps<T> {}

/** Groups related items in a `ListBox`. Start it with a `ListBoxSectionHeader`. */
export function ListBoxSection<T extends object>({ className, ...props }: ListBoxSectionProps<T>) {
  return (
    <RACListBoxSection
      {...props}
      className={twMerge(optionSectionStyles(), className)}
    />
  )
}
ListBoxSection.displayName = 'ListBoxSection'

/* -------------------------------------------------------------------------------------------------
 * List box section header
 * -----------------------------------------------------------------------------------------------*/

export interface ListBoxSectionHeaderProps extends RACHeaderProps {}

/** The heading of a `ListBoxSection`. */
export function ListBoxSectionHeader({ className, ...props }: ListBoxSectionHeaderProps) {
  return (
    <RACHeader
      {...props}
      className={twMerge(optionSectionHeaderStyles(), className)}
    />
  )
}
ListBoxSectionHeader.displayName = 'ListBoxSectionHeader'
