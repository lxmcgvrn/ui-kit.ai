import type { ForwardedRef } from 'react'
import type { ToggleButtonProps as RACToggleButtonProps } from 'react-aria-components'

import { use } from 'react'
import { composeRenderProps, ToggleButton as RACToggleButton } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { ToggleButtonVariant } from '../toggle-button-group/toggle-button-group'

import { getIconSideProps, renderSlot, Slot, type SlotNode } from '../lib/types/slotted-node'
import { ToggleGroupStyleContext } from '../toggle-button-group/toggle-button-group'

/** Matches `Button`, with the resting look reserved for the unselected state. */
const toggleButtonStyles = tv({
  base: [
    'rounded-sm',
    'border',
    'inline-flex shrink-0 items-center justify-center gap-1.5',
    'h-(--height-ui-element)',
    'text-center text-sm font-medium',
    'cursor-pointer',
    'transition-colors',
    'px-4 py-2',
    // Keeps an icon as far from the side as from the top and bottom.
    'data-icon-left:pl-2 data-icon-right:pr-2',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
  ],
  compoundVariants: [
    {
      class: 'surface-primary',
      isSelected: false,
      variant: 'primary',
    },
    {
      class: ['shadow-xs', 'border-field text-lo-contrast bg-transparent', 'hover:bg-tint', 'pressed:bg-tint'],
      isSelected: false,
      variant: 'secondary',
    },
    {
      class: ['text-lo-contrast border-transparent bg-transparent', 'hover:bg-tint', 'pressed:bg-tint'],
      isSelected: false,
      variant: 'tertiary',
    },
  ],
  defaultVariants: {
    isAttached: false,
    isIcon: false,
    isSelected: false,
    variant: 'secondary',
  },
  variants: {
    isAttached: {
      true: [
        'rounded-none',
        // The focus ring has to clear the neighbour it overlaps.
        'focus-visible:z-10',
        // horizontal
        'group-orientation-horizontal/toggle-group:-ml-px',
        'group-orientation-horizontal/toggle-group:first:ml-0',
        'group-orientation-horizontal/toggle-group:first:rounded-l-sm',
        'group-orientation-horizontal/toggle-group:last:rounded-r-sm',
        // vertical
        'group-orientation-vertical/toggle-group:-mt-px',
        'group-orientation-vertical/toggle-group:first:mt-0',
        'group-orientation-vertical/toggle-group:first:rounded-t-sm',
        'group-orientation-vertical/toggle-group:last:rounded-b-sm',
      ],
    },
    isIcon: {
      true: 'aspect-square w-(--height-ui-element) px-2 [&_svg]:mx-auto',
    },
    isSelected: {
      false: '',
      // Sits in rather than on: tinted, ruled, and unlifted.
      true: ['border-field text-hi-contrast bg-tint', 'hover:bg-tint', 'pressed:bg-tint', 'shadow-none'],
    },
    variant: {
      primary: '',
      secondary: '',
      tertiary: '',
    },
  },
})

export interface ToggleButtonProps extends RACToggleButtonProps {
  /** `error` colors the button red, for a destructive toggle. */
  intent?: 'error'

  /** Square, fixed-size button for an icon. Pass `aria-label` when there is no text. */
  isIcon?: boolean

  ref?: ForwardedRef<HTMLButtonElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode

  /** Visual emphasis. Falls back to the one set on the enclosing group. */
  variant?: ToggleButtonVariant
}

/** Turns an option on or off, sitting pressed in for as long as it stays on. */
export function ToggleButton({ intent, isIcon = false, ref, slotLeft, slotRight, variant, ...props }: ToggleButtonProps) {
  const group = use(ToggleGroupStyleContext)

  return (
    <RACToggleButton
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        twMerge(
          toggleButtonStyles({
            isAttached: group?.isAttached ?? false,
            isIcon,
            isSelected: renderProps.isSelected,
            variant: variant ?? group?.variant ?? 'secondary',
          }),
          intent,
          className
        )
      )}
      {...getIconSideProps({ children: props.children, slotLeft, slotRight })}
      ref={ref}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {renderSlot(slotLeft, {
            'data-slot': Slot.LEFT,
          })}

          {children}

          {renderSlot(slotRight, {
            'data-slot': Slot.RIGHT,
          })}
        </>
      ))}
    </RACToggleButton>
  )
}
ToggleButton.displayName = 'ToggleButton'
