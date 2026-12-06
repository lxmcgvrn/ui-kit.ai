import type { ReactNode } from 'react'
import type {
  HeaderProps as RACHeaderProps,
  ListBoxItemProps as RACListBoxItemProps,
  ListBoxProps as RACListBoxProps,
  ListBoxSectionProps as RACListBoxSectionProps,
} from 'react-aria-components'

import { LucideCheck } from 'lucide-react'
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
  optionIconStyles,
  optionIndicatorStyles,
  optionLabelStyles,
  optionSectionHeaderStyles,
  optionSectionStyles,
  optionsScrollAreaStyles,
  optionStyles,
  optionTextStyles,
} from '../lib/styles/option'
import { ScrollArea } from '../scroll-area/scroll-area'

export interface ListBoxProps<T extends object = object> extends Omit<RACListBoxProps<T>, 'layout' | 'orientation'> {}

/**
 * A list of options, one or more of them selectable.
 * @remarks Compose `ListBoxItem`s as children, or render one per entry in `items`.
 */
export function ListBox<T extends object>(props: ListBoxProps<T>) {
  return (
    <ScrollArea className={optionsScrollAreaStyles()}>
      <RACListBox
        {...props}
        className={composeRenderProps(props.className, (className) => twMerge('p-1', className))}
      />
    </ScrollArea>
  )
}
ListBox.displayName = 'ListBox'

export interface ListBoxItemProps<T extends object = object> extends Omit<RACListBoxItemProps<T>, 'children' | 'render'> {
  children?: ReactNode

  /** Secondary text under the label. */
  description?: ReactNode

  /** Decorative icon before the label. */
  icon?: ReactNode

  /** `error` colors the item red, for a destructive option. */
  intent?: 'error'
}

/**
 * An option in a `ListBox`. Shows a checkmark while selected.
 * @remarks A link marks the current page with its background instead.
 */
export function ListBoxItem<T extends object>(props: ListBoxItemProps<T>) {
  const { children, description, href, icon, intent } = props

  return (
    <RACListBoxItem
      // Passes `icon` on too, so `SelectButton` can show the picked option's icon.
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge(optionStyles({ intent }), className))}
      textValue={props.textValue ?? (typeof children === 'string' ? children : undefined)}
    >
      {({ isSelected }) => (
        <>
          {icon == null ? null : <span className={optionIconStyles()}>{icon}</span>}
          <span className={optionTextStyles()}>
            <RACText
              className={optionLabelStyles()}
              slot='label'
            >
              {children}
            </RACText>
            {description == null ? null : (
              <RACText
                className={optionDescriptionStyles()}
                slot='description'
              >
                {description}
              </RACText>
            )}
          </span>
          {isSelected && href == null ? <LucideCheck className={optionIndicatorStyles()} /> : null}
        </>
      )}
    </RACListBoxItem>
  )
}
ListBoxItem.displayName = 'ListBoxItem'

export interface ListBoxSectionProps<T extends object = object> extends RACListBoxSectionProps<T> {}

/** Groups related items in a `ListBox`. Start it with a `ListBoxSectionHeader`. */
export function ListBoxSection<T extends object>(props: ListBoxSectionProps<T>) {
  return (
    <RACListBoxSection
      {...props}
      className={twMerge(optionSectionStyles(), props.className)}
    />
  )
}
ListBoxSection.displayName = 'ListBoxSection'

export interface ListBoxSectionHeaderProps extends RACHeaderProps {}

/** The heading of a `ListBoxSection`. */
export function ListBoxSectionHeader(props: ListBoxSectionHeaderProps) {
  return (
    <RACHeader
      {...props}
      className={twMerge(optionSectionHeaderStyles(), props.className)}
    />
  )
}
ListBoxSectionHeader.displayName = 'ListBoxSectionHeader'
