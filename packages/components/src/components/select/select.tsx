'use client'

import type { ForwardedRef } from 'react'
import type {
    ButtonProps as RACButtonProps,
    SelectProps as RACSelectProps,
} from 'react-aria-components'

import { IconSelector } from '@tabler/icons-react'
import { useContext } from 'react'
import {
    Button as RACButton,
    ListBox as RACListBox,
    Select as RACSelect,
    SelectStateContext as RACSelectStateContext,
    SelectValue as RACSelectValue,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type { OptionsSchema } from '../../types/options'

import { collectionPopoverStyles } from '../../styles/collection-item'
import { fieldVariants } from '../../styles/field-variants'
import { renderSlot, type SlotNode } from '../../types/slotted-node'
import { OptionRenderer } from '../options/options'
import { Popover } from '../popover/popover'

/* -----------------------------------------------------------------------------
 * Select
 * ---------------------------------------------------------------------------*/

export interface SelectProps<
    T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>,
> extends Omit<RACSelectProps<T>, 'defaultSelectedKey' | 'onSelectionChange' | 'selectedKey'> {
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
        <RACSelect
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group invalid:error relative w-full',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            ref={ref}
        >
            {(renderProps) => {
                return (
                    <>
                        {typeof children === 'function' ? children(renderProps) : children}
                        <Popover className='min-w-(--trigger-width)'>
                            <RACListBox<T>
                                className={collectionPopoverStyles()}
                                items={items}
                            >
                                {(props) => (
                                    <OptionRenderer
                                        {...props}
                                        showCheckmarkOnSelected={showCheckmarkOnSelected}
                                        type='listbox'
                                    />
                                )}
                            </RACListBox>
                        </Popover>
                    </>
                )
            }}
        </RACSelect>
    )
}
Select.displayName = 'Select'

/* -----------------------------------------------------------------------------
 * SelectButton
 * ---------------------------------------------------------------------------*/

export interface SelectButtonProps extends RACButtonProps {
    /**
     * Whether to hide the field's border, such as when it sits inside another bordered element.
     */
    isBorderless?: boolean
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLButtonElement>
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
    const state = useContext(RACSelectStateContext)
    const selectedItemIcon: null | SlotNode = state?.selectedItems[0]?.props.icon

    return (
        <RACButton
            {...props}
            className={(renderProps) =>
                twMerge(
                    selectButtonStyles({
                        isBorderless,
                    }),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        >
            {renderSlot(selectedItemIcon ?? slotLeft, {
                className: 'text-placeholder svg-lh',
                'data-slot': 'slot-left',
            })}
            <RACSelectValue
                className={twMerge([
                    'inline-flex flex-1 items-center gap-2',
                    'truncate',
                    'placeholder-shown:text-placeholder',
                ])}
            >
                {({ defaultChildren, isPlaceholder, selectedText }) =>
                    isPlaceholder ? defaultChildren : selectedText
                }
            </RACSelectValue>
            {renderSlot(slotRight, {
                className: 'text-placeholder svg-lh',
                'data-slot': 'slot-right',
            })}
        </RACButton>
    )
}
SelectButton.displayName = 'SelectButton'

const selectButtonStyles = tv({
    base: [
        'flex items-center gap-1.5',
        'py-1.25 pr-2.5 pl-3',
        'has-data-[slot=slot-left]:pl-2',
        'has-data-[slot=slot-right]:pr-2',
        'w-full cursor-pointer text-start',
    ],
    extend: fieldVariants,
})
