import type { ReactNode } from 'react'
import type {
    ListBoxItemProps as AriaListBoxItemProps,
    ListBoxSectionProps as AriaListBoxSectionProps,
    MenuItemProps as AriaMenuItemProps,
    MenuSectionProps as AriaMenuSectionProps,
} from 'react-aria-components'

import type { Intent } from './intent'

/**
 * An option in a list box or menu.
 */
export interface OptionsItemSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
>
    extends AriaItemProps<TValue>, OptionSchemaBase<TType, TItemId> {
    /**
     * The option's content. Defaults to its `textValue`.
     */
    children?: ReactNode
    /**
     * More detail, shown below the option's text.
     */
    description?: string
    /**
     * A URL to link to.
     */
    href?: string
    /**
     * An icon shown before the option's text.
     */
    icon?: ReactNode
    /**
     * The option's unique id, as used in `value` and `disabledKeys`.
     */
    id: TItemId
    /**
     * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
     */
    intent?: Intent
    /**
     * Only for sections.
     */
    items?: never
    /**
     * The option's text, used for its accessible name and for typeahead.
     */
    textValue: string
}

/**
 * An option, or a section of options.
 */
export type OptionsSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
> = OptionsItemSchema<TType, TItemId, TValue> | OptionsSectionSchema<TType, TItemId, TValue>

/**
 * A section of options in a list box or menu.
 */
export interface OptionsSectionSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
>
    extends
        AriaSectionProps<OptionsItemSchema<TType, TItemId, TValue>>,
        OptionSchemaBase<TType, TItemId> {
    /**
     * Only for options.
     */
    children?: never
    /**
     * Only for options.
     */
    description?: never
    /**
     * Only for options.
     */
    href?: never
    /**
     * Only for options.
     */
    icon?: never
    /**
     * The section's unique id.
     */
    id: string
    /**
     * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
     */
    intent?: never
    /**
     * The options in the section.
     */
    items?: OptionsItemSchema<TType, TItemId, TValue>[]
    /**
     * The section's heading.
     */
    textValue?: string
}

/**
 * Whether options are shown in a list box or a menu.
 */
export type OptionType = 'listbox' | 'menu'

type AriaItemProps<TValue extends object = object> = Omit<
    AriaListBoxItemProps<TValue> & AriaMenuItemProps<TValue>,
    'children' | 'id' | 'render' | 'textValue'
>

type AriaSectionProps<TValue extends object = object> = Omit<
    AriaListBoxSectionProps<TValue> & AriaMenuSectionProps<TValue>,
    'children' | 'id' | 'render' | 'title'
>

interface OptionSchemaBase<TType extends OptionType, TItemId extends string = string> {
    /**
     * The option's content. Defaults to its `textValue`.
     */
    children?: ReactNode
    /**
     * More detail, shown below the option's text.
     */
    description?: string
    /**
     * A URL to link to.
     */
    href?: string
    /**
     * An icon shown before the option's text.
     */
    icon?: ReactNode
    /**
     * The option's unique id, as used in `value` and `disabledKeys`.
     */
    id: string | TItemId
    /**
     * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
     */
    intent?: Intent
    /**
     * The options in the section.
     */
    items?: OptionSchemaBase<TType, TItemId>[]
    /**
     * The option's text, used for its accessible name and for typeahead.
     */
    textValue?: string
}
