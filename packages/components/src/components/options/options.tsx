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

import {
    collectionHeaderStyles,
    collectionItemContentStyles,
    collectionItemStyles,
} from '../../styles/collection-item'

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
                    {props.icon}
                    <div className='flex-1 truncate'>
                        <span className='flex items-center gap-1 truncate'>
                            {props.children ?? props.textValue}
                        </span>
                        {props.description != null ? (
                            <RACText
                                className='text-lo-contrast group-focus/options-item:text-hi-contrast truncate text-sm font-normal'
                                slot='description'
                            >
                                {props.description}
                            </RACText>
                        ) : null}
                    </div>
                    {showCheckmarkOnSelected === true && isSelected ? (
                        <IconCheck aria-hidden />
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
        collectionItemContentStyles(),
        // icons, unless they have a color of their own
        'not-disabled:[:where(&)>svg]:text-lo-contrast',
        // focus, which follows the pointer in a menu
        'focus:bg-tint',
    ],
    extend: collectionItemStyles,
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
            className={collectionHeaderStyles()}
            {...props}
        />
    )
}
OptionsSectionHeader.displayName = 'OptionsSectionHeader'
