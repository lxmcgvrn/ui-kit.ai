'use client'

import type { ForwardedRef } from 'react'
import type { SelectProps as AriaSelectProps, ButtonProps } from 'react-aria-components'

import { IconSelector } from '@tabler/icons-react'
import { useContext } from 'react'
import {
    Button as AriaButton,
    ListBox as AriaListBox,
    Select as AriaSelect,
    SelectValue as AriaSelectValue,
    SelectStateContext,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type { OptionsSchema } from '../../types/options'

import { fieldVariants } from '../../styles/field-variants'
import { renderSlot, type SlotNode } from '../../types/slotted-node'
import { OptionRenderer } from '../options/options'
import { Popover } from '../popover/popover'

/* -----------------------------------------------------------------------------
 * Select
 * ---------------------------------------------------------------------------*/

export interface SelectProps<
    T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>,
> extends Omit<AriaSelectProps<T>, 'defaultSelectedKey' | 'onSelectionChange' | 'selectedKey'> {
    /**
     * Item objects in the collection.
     */
    items?: Iterable<T>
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
 * {@linkcode Select} lets a user choose one option from a list, which opens in a {@linkcode Popover} when they press
 * it.
 *
 * @see https://react-aria.adobe.com/Select
 */
export function Select<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    children = SelectButton,
    items,
    ref,
    showCheckmarkOnSelected = true,
    ...props
}: SelectProps<T>) {
    return (
        <AriaSelect
            {...props}
            className={(rp) =>
                twMerge(
                    'group invalid:error relative w-full outline-0!',
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            ref={ref}
        >
            {(rp) => {
                return (
                    <>
                        {typeof children === 'function' ? children(rp) : children}
                        <Popover className='min-w-(--trigger-width)'>
                            <AriaListBox<T>
                                className='max-h-[inherit] overflow-auto p-1 outline-none [clip-path:inset(0_0_0_0_round_.25rem)]'
                                items={items}
                            >
                                {(props) => (
                                    <OptionRenderer
                                        {...props}
                                        showCheckmarkOnSelected={showCheckmarkOnSelected}
                                        type='listbox'
                                    />
                                )}
                            </AriaListBox>
                        </Popover>
                    </>
                )
            }}
        </AriaSelect>
    )
}
Select.displayName = 'Select'

/* -----------------------------------------------------------------------------
 * SelectButton
 * ---------------------------------------------------------------------------*/

export interface SelectButtonProps extends ButtonProps {
    /**
     * Whether to hide the field's border, such as when it sits inside another bordered element.
     */
    isBorderless?: boolean
    /**
     * A decorative element, such as an icon, before the content, with less padding on that side.
     */
    slotLeft?: SlotNode
    /**
     * A decorative element, such as an icon, after the content, with less padding on that side.
     */
    slotRight?: SlotNode
}

/**
 * {@linkcode SelectButton} opens a {@linkcode Select}, and shows the selected option.
 */
export function SelectButton({
    isBorderless,
    slotLeft,
    slotRight = <IconSelector aria-hidden />,
    ...props
}: SelectButtonProps) {
    const state = useContext(SelectStateContext)
    const selectedItemIcon: null | SlotNode = state?.selectedItems[0]?.props.icon

    return (
        <AriaButton
            {...props}
            className={(rp) =>
                twMerge(
                    selectButtonStyles({
                        isBorderless,
                    }),
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            data-variant-borderless={isBorderless}
        >
            {renderSlot(selectedItemIcon ?? slotLeft, {
                className: 'text-placeholder [&:is(svg)]:size-3 [&:is(svg)]:shrink-0',
                'data-slot': 'slot-left',
            })}
            <AriaSelectValue
                className={twMerge([
                    'inline-flex flex-1 items-center gap-2',
                    'truncate',
                    'placeholder-shown:text-placeholder',
                ])}
            >
                {({ defaultChildren, isPlaceholder, selectedText }) =>
                    isPlaceholder ? defaultChildren : selectedText
                }
            </AriaSelectValue>
            {renderSlot(slotRight, {
                className: 'text-placeholder [&:is(svg)]:size-3 [&:is(svg)]:shrink-0',
                'data-slot': 'slot-right',
            })}
        </AriaButton>
    )
}
SelectButton.displayName = 'SelectButton'

const selectButtonStyles = tv({
    base: [
        'flex items-center gap-1.5',
        'py-2 pr-2.5 pl-3',
        'has-data-[slot=slot-left]:pl-2',
        'has-data-[slot=slot-right]:pr-2',
        'text-sm',
        'w-full cursor-pointer text-start',
    ],
    extend: fieldVariants,
})
