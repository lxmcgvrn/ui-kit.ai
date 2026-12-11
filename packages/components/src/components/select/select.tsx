import type { ForwardedRef, ReactNode } from 'react'
import type { ButtonProps as RACButtonProps, SelectProps as RACSelectProps } from 'react-aria-components'

import { LucideChevronDown, LucideChevronUp } from 'lucide-react'
import { useContext, useMemo } from 'react'
import {
  composeRenderProps,
  Button as RACButton,
  ButtonContext as RACButtonContext,
  DEFAULT_SLOT as RACDEFAULT_SLOT,
  Select as RACSelect,
  SelectStateContext as RACSelectStateContext,
  SelectValue as RACSelectValue,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { renderSlot, type SlotNode } from '../../lib/types/slotted-node'
import { fieldVariants } from '../../styles/field-variants'
import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'

/* -------------------------------------------------------------------------------------------------
 * Select
 * -----------------------------------------------------------------------------------------------*/

export interface SelectProps<T extends object = object> extends RACSelectProps<T> {
  ref?: ForwardedRef<HTMLDivElement>
}

/**
 * Displays a collapsible list of options, of which the user picks one.
 * @remarks Compose a `SelectButton`, then a `Popover` holding a `ListBox`.
 */
export function Select<T extends object>({ children, ref, ...props }: SelectProps<T>) {
  return (
    <RACSelect
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('group relative w-full', className))}
      ref={ref}
    >
      {composeRenderProps(children, (children) => (
        <SelectButtons>{children}</SelectButtons>
      ))}
    </RACSelect>
  )
}
Select.displayName = 'Select'

/** Hands the composed buttons their slot props; the trigger keeps RAC's wiring. */
function SelectButtons({ children }: { children: ReactNode }) {
  return <RACButtonContext.Provider value={useSelectButtons()}>{children}</RACButtonContext.Provider>
}
SelectButtons.displayName = 'SelectButtons'

/** Slot props for the `FieldButtonClear` a caller composes in. */
function useSelectButtons() {
  const state = useContext(RACSelectStateContext)
  const trigger = useContext(RACButtonContext)
  const isEmpty = state == null || state.selectedItems.length === 0

  return useMemo(() => {
    /* RAC hands the trigger its props through ButtonContext plain, never as slots. */
    const triggerProps: RACButtonProps = trigger != null && !('slots' in trigger) ? (trigger as RACButtonProps) : {}

    return {
      slots: {
        clear: {
          'data-empty': isEmpty || undefined,
          isDisabled: isEmpty || triggerProps.isDisabled === true,
          onPress: () => state?.setValue(null),
        },
        [RACDEFAULT_SLOT]: triggerProps,
      },
    }
  }, [isEmpty, state, trigger])
}

/* -------------------------------------------------------------------------------------------------
 * Select button
 * -----------------------------------------------------------------------------------------------*/

export interface SelectButtonProps extends RACButtonProps {
  /** When `true`, SelectButton renders without its border and background. */
  isBorderless?: boolean

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode
}

/** Trigger for a {@link Select}; shows the selected item's text. */
export function SelectButton({ isBorderless, slotLeft, slotRight, ...props }: SelectButtonProps) {
  const state = useContext(RACSelectStateContext)
  // `ListBoxItem` passes its `icon` on to the collection node.
  const selectedItemProps = state?.selectedItems[0]?.props as undefined | { icon?: SlotNode }
  const chevron = state?.isOpen === true ? <LucideChevronUp aria-hidden /> : <LucideChevronDown aria-hidden />

  return (
    <RACButton
      {...props}
      className={composeRenderProps(props.className, (className) =>
        selectButtonStyles({ className, isBorderless, isInvalid: state?.displayValidation.isInvalid })
      )}
      data-variant-borderless={isBorderless}
    >
      {renderSlot(selectedItemProps?.icon ?? slotLeft, { className: slotClassName, 'data-slot': 'slot-left' })}
      <RACSelectValue className='placeholder-shown:text-neutral-10 inline-flex flex-1 items-center gap-2 truncate'>
        {({ selectedText }) => selectedText}
      </RACSelectValue>
      <AnimatedIconContainer>
        {renderSlot(slotRight ?? chevron, { className: slotClassName, 'data-slot': 'slot-right' })}
      </AnimatedIconContainer>
    </RACButton>
  )
}
SelectButton.displayName = 'SelectButton'

const selectButtonStyles = tv({
  base: [
    'flex w-full cursor-pointer items-center gap-1.5 py-2 pr-2.5 pl-3 text-start text-sm',
    '[&:has([data-slot=slot-left])]:pl-2 [&:has([data-slot=slot-right])]:pr-2',
  ],
  extend: fieldVariants,
})

const slotClassName = 'text-neutral-10 [&:is(svg)]:size-4 [&:is(svg)]:shrink-0'
