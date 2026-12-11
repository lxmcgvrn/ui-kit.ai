import type { SearchFieldProps as RACSearchFieldProps } from 'react-aria-components'

import { LucideX } from 'lucide-react'
import { type ComponentProps, type ForwardedRef } from 'react'
import { composeRenderProps, SearchField as RACSearchField } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { FieldButton } from '../field-button/field-button'
import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

/* -------------------------------------------------------------------------------------------------
 * Search field
 * -----------------------------------------------------------------------------------------------*/

export interface SearchFieldProps extends RACSearchFieldProps {
  /**
   * Collapses to its icon while empty and unfocused. Give it a width to open to.
   * @remarks Compose a `SearchFieldGroup` and an `Input` with an `icon`.
   */
  isCollapsible?: boolean
  ref?: ForwardedRef<HTMLInputElement>
}

/** A search field allows a user to enter and clear a search query. */
export function SearchField({ children = <Input />, isCollapsible = false, ref, ...props }: SearchFieldProps) {
  return (
    <RACSearchField
      {...props}
      className={composeRenderProps(props.className, (className) => searchFieldStyles({ className, isCollapsible }))}
      data-collapsible={isCollapsible || undefined}
      onKeyDown={(event) => {
        // React Aria clears on Escape; once it's empty, Escape blurs, so it collapses.
        if (isCollapsible && event.key === 'Escape' && event.target instanceof HTMLInputElement && event.target.value === '') {
          event.target.blur()
        }
        props.onKeyDown?.(event)
      }}
      ref={ref}
    >
      {children}
    </RACSearchField>
  )
}
SearchField.displayName = 'SearchField'

const searchFieldStyles = tv({
  base: 'group group/search-field relative w-full',
  variants: {
    isCollapsible: {
      true: [
        // transition
        // eslint-disable-next-line no-restricted-syntax -- The field grows, and scaling it would stretch its text.
        'ease-out-expo transition-[width] duration-500 motion-reduce:transition-none',
        // Native focus: React Aria doesn't mark it on a search field.
        '[&[data-empty]:not(:focus-within)]:w-(--height-ui-element)',
      ],
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Search field clear button
 * -----------------------------------------------------------------------------------------------*/

export interface SearchFieldClearButtonProps extends ComponentProps<typeof FieldButton> {}

/** A `FieldButton` to clear the text field. */
export function SearchFieldClearButton(props: SearchFieldClearButtonProps) {
  return (
    <TooltipTrigger delay={0}>
      <FieldButton
        {...props}
        className={composeRenderProps(props.className, (className) => twMerge('group-empty/search-field:invisible', className))}
        slot='clear'
      >
        <LucideX aria-hidden />
      </FieldButton>

      <Tooltip placement='top'>Clear</Tooltip>
    </TooltipTrigger>
  )
}
SearchFieldClearButton.displayName = 'SearchFieldClearButton'

/* -------------------------------------------------------------------------------------------------
 * Search field group
 * -----------------------------------------------------------------------------------------------*/

export interface SearchFieldGroupProps extends ComponentProps<typeof FieldGroup> {}

/** The `FieldGroup` for a `SearchField`; its frame fades while collapsed. */
export function SearchFieldGroup(props: SearchFieldGroupProps) {
  return (
    <FieldGroup
      {...props}
      className={composeRenderProps(props.className, (className) => searchFieldGroupStyles({ className }))}
    />
  )
}
SearchFieldGroup.displayName = 'SearchFieldGroup'

const searchFieldGroupStyles = tv({
  // Collapsed, the frame fades away, and the field reads as an icon button.
  base: [
    'group-[[data-collapsible][data-empty]:not(:focus-within)]/search-field:border-transparent',
    'group-[[data-collapsible][data-empty]:not(:focus-within)]/search-field:bg-transparent',
    'group-[[data-collapsible][data-empty]:not(:focus-within)]/search-field:hover:bg-neutral-4',
    'group-[[data-collapsible][data-empty]:not(:focus-within)]/search-field:[:where(&)_input]:cursor-pointer',
  ],
})
