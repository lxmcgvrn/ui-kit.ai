import type { ComponentProps, ForwardedRef, ReactNode } from 'react'
import type { ButtonProps as RACButtonProps, ComboBoxProps as RACComboBoxProps } from 'react-aria-components'

import { LucideChevronDown, LucideChevronUp } from 'lucide-react'
import { useContext, useMemo } from 'react'
import {
  composeRenderProps,
  ButtonContext as RACButtonContext,
  ComboBox as RACComboBox,
  ComboBoxStateContext as RACComboBoxStateContext,
  DEFAULT_SLOT as RACDEFAULT_SLOT,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'
import { FieldButton } from '../field-button/field-button'
import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'

/* -------------------------------------------------------------------------------------------------
 * Combo box
 * -----------------------------------------------------------------------------------------------*/

export interface ComboBoxProps<T extends object = object> extends RACComboBoxProps<T> {
  ref?: ForwardedRef<HTMLDivElement>
}

/**
 * A text input plus listbox, letting users filter options by typing.
 * @remarks Compose a `ComboBoxFieldGroup`, then a `Popover` holding a `ListBox`.
 */
export function ComboBox<T extends object>({ children, ref, ...props }: ComboBoxProps<T>) {
  return (
    <RACComboBox<T>
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('group relative w-full', className))}
      ref={ref}
    >
      {composeRenderProps(children, (children) => (
        <ComboBoxButtons>{children}</ComboBoxButtons>
      ))}
    </RACComboBox>
  )
}
ComboBox.displayName = 'ComboBox'

/** Hands the composed buttons their slot props; the trigger keeps RAC's wiring. */
function ComboBoxButtons({ children }: { children: ReactNode }) {
  return <RACButtonContext.Provider value={useComboBoxButtons()}>{children}</RACButtonContext.Provider>
}
ComboBoxButtons.displayName = 'ComboBoxButtons'

/** Slot props for the `FieldButtonClear` a caller composes in. */
function useComboBoxButtons() {
  const state = useContext(RACComboBoxStateContext)
  const trigger = useContext(RACButtonContext)
  const isEmpty = state == null || state.inputValue === ''

  return useMemo(() => {
    /* RAC hands the trigger its props through ButtonContext plain, never as slots. */
    const triggerProps: RACButtonProps = trigger != null && !('slots' in trigger) ? (trigger as RACButtonProps) : {}

    return {
      slots: {
        clear: {
          'data-empty': isEmpty || undefined,
          isDisabled: isEmpty || triggerProps.isDisabled === true,
          onPress: () => {
            state?.setInputValue('')
            state?.setValue(null)
          },
        },
        [RACDEFAULT_SLOT]: triggerProps,
      },
    }
  }, [isEmpty, state, trigger])
}

/* -------------------------------------------------------------------------------------------------
 * Combo box field group
 * -----------------------------------------------------------------------------------------------*/

export interface ComboBoxFieldGroupProps extends ComponentProps<typeof FieldGroup> {}

/** Wraps the ComboBox input and its buttons; measured to size the popover. */
export function ComboBoxFieldGroup(props: ComboBoxFieldGroupProps) {
  return <FieldGroup {...props} />
}
ComboBoxFieldGroup.displayName = 'ComboBoxFieldGroup'

/* -------------------------------------------------------------------------------------------------
 * Combo box input
 * -----------------------------------------------------------------------------------------------*/

export interface ComboBoxInputProps extends ComponentProps<typeof Input> {}

/** Text input for a ComboBox; toggles the popover on click. */
export function ComboBoxInput(props: ComboBoxInputProps) {
  const state = useContext(RACComboBoxStateContext)
  const selected = state?.selectedItems[0]
  // `ListBoxItem` passes its `icon` on to the collection node.
  const selectedProps = selected?.props as undefined | { icon?: ComboBoxInputProps['icon'] }

  return (
    <Input
      {...props}
      defaultValue={selected?.textValue ?? props.defaultValue}
      icon={selectedProps?.icon ?? props.icon}
      onClick={(e) => {
        state?.toggle(null, 'focus')
        props.onClick?.(e)
      }}
      placeholder={selected?.textValue ?? props.placeholder ?? ''}
    />
  )
}
ComboBoxInput.displayName = 'ComboBoxInput'

/* -------------------------------------------------------------------------------------------------
 * Combo box button
 * -----------------------------------------------------------------------------------------------*/

export interface ComboBoxButtonProps extends Omit<ComponentProps<typeof FieldButton>, 'children' | 'isDisabled' | 'onPress'> {}

/** Opens the ComboBox popover. ComboBox sets `onPress` and `isDisabled` for you. */
export function ComboBoxButton(props: ComboBoxButtonProps) {
  const state = useContext(RACComboBoxStateContext)

  return (
    <FieldButton {...props}>
      <AnimatedIconContainer>
        {state?.isOpen === true ? <LucideChevronUp aria-hidden /> : <LucideChevronDown aria-hidden />}
      </AnimatedIconContainer>
    </FieldButton>
  )
}
ComboBoxButton.displayName = 'ComboBoxButton'
