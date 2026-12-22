import type { HeaderProps as RACHeaderProps } from 'react-aria-components'

import { IconCheck } from '@tabler/icons-react'
import {
    Collection as RACCollection,
    Header as RACHeader,
    ListBoxItem as RACListBoxItem,
    ListBoxSection as RACListBoxSection,
    MenuItem as RACMenuItem,
    MenuSection as RACMenuSection,
    Text as RACText,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type {
    OptionsItemSchema,
    OptionsSchema,
    OptionsSectionSchema,
    OptionType,
} from '../../types/options'
import type { ListBox } from '../list-box/list-box'
import type { Menu } from '../menu/menu'

/**
 * Renders an option, or a section of options, in a {@linkcode ListBox} or {@linkcode Menu}.
 */
export function OptionRenderer<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
>(
    props: OptionsSchema<TType, TItemId, TValue> & {
        showCheckmarkOnSelected?: boolean
        type: TType
    }
) {
    if (isItem(props)) {
        return <OptionsItem {...props} />
    } else if (isSection(props)) {
        return <OptionsSection<TType> {...props} />
    }

    return null
}
OptionRenderer.displayName = 'OptionRenderer'

function isItem<TType extends OptionType>(
    props: OptionsSchema<TType>
): props is OptionsItemSchema<TType> {
    return !('items' in props)
}

function OptionsItem<TType extends OptionType>({
    intent,
    showCheckmarkOnSelected,
    type,
    ...props
}: OptionsItemSchema<TType> & {
    showCheckmarkOnSelected?: boolean
    type: TType
}) {
    // They take the same props, except for `render`, which options don't have.
    const Component = (type === 'listbox' ? RACListBoxItem : RACMenuItem) as typeof RACListBoxItem

    return (
        <Component
            {...props}
            aria-label={props.textValue}
            className={(renderProps) =>
                twMerge(
                    optionStyle(),
                    intent,
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        >
            {({ isSelected }) => (
                <>
                    {props.icon != null ? (
                        <div
                            className={twMerge(
                                'flex',
                                'text-lo-contrast group-focus-visible/options-item:text-inherit',
                                'pointer-events-none',
                                'svg-lh'
                            )}
                        >
                            {props.icon}
                        </div>
                    ) : null}
                    <div className='flex-1 truncate'>
                        <span
                            className={twMerge(
                                'flex items-center gap-1',
                                'truncate font-normal',
                                'group-selected/options-item:font-medium'
                            )}
                        >
                            {props.children ?? props.textValue}
                        </span>
                        {props.description != null ? (
                            <RACText
                                className='text-lo-contrast group-focus/options-item:text-hi-contrast truncate text-sm font-normal
                                    group-focus-visible/options-item:text-inherit'
                                slot='description'
                            >
                                {props.description}
                            </RACText>
                        ) : null}
                    </div>
                    {showCheckmarkOnSelected === true && isSelected ? (
                        <IconCheck
                            aria-hidden
                            className='text-lo-contrast svg-lh group-focus-visible/options-item:text-inherit'
                        />
                    ) : null}
                </>
            )}
        </Component>
    )
}
OptionsItem.displayName = 'OptionsItem'

const optionStyle = tv({
    base: [
        'group/options-item',
        'flex items-center gap-1.5',
        'cursor-default',
        'text-hi-contrast text-sm',
        'rounded-sm outline-0 select-none',
        'px-2 py-0.5',
        'forced-color-adjust-none',
        // disabled
        'disabled:text-placeholder',
        // hover, unless a keyboard is moving focus through the list
        'not-in-[:is([role=listbox],[role=menu]):has([data-focus-visible])]:hover:bg-tint',
        // focus
        'focus:bg-tint',
        // selected
        'not-focus-visible:selected:bg-tint',
        // keyboard focus: the primary color, in place of a ring
        'focus-visible:bg-primary focus-visible:text-accent',
    ],
})

type OptionsSectionProps<TType extends OptionType> = OptionsSectionSchema<TType> & {
    showCheckmarkOnSelected?: boolean
    type: TType
}

function isSection<TType extends OptionType>(
    item: OptionsSchema<TType> & { type: TType }
): item is OptionsSectionProps<TType> {
    return 'items' in item === true
}

function OptionsSection<TType extends OptionType>({
    showCheckmarkOnSelected,
    type,
    ...props
}: OptionsSectionProps<TType>) {
    const Component = type === 'listbox' ? RACListBoxSection : RACMenuSection

    return (
        <Component className='mb-2 last:mb-0'>
            {props.textValue != null ? (
                <OptionsSectionHeader>{props.textValue}</OptionsSectionHeader>
            ) : null}

            <RACCollection items={props.items}>
                {(props) => (
                    <OptionsItem
                        {...props}
                        showCheckmarkOnSelected={showCheckmarkOnSelected}
                        type={type}
                    />
                )}
            </RACCollection>
        </Component>
    )
}
OptionsSection.displayName = 'OptionsSection'

function OptionsSectionHeader(props: RACHeaderProps) {
    return (
        <RACHeader
            className='text-lo-contrast px-1.5 py-1 text-xs font-medium tracking-wide uppercase'
            {...props}
        />
    )
}
OptionsSectionHeader.displayName = 'OptionsSectionHeader'
