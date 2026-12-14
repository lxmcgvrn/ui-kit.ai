import type { ReactNode } from 'react'
import type {
    ListBoxItemProps as AriaListBoxItemProps,
    ListBoxSectionProps as AriaListBoxSectionProps,
    MenuItemProps as AriaMenuItemProps,
    MenuSectionProps as AriaMenuSectionProps,
} from 'react-aria-components'

import type { Intent } from './intent'

/** One row in a `NavigationTree`. Nest `items` to fold them under it. */
export interface NavigationTreeItemSchema {
    /** Leave out on a parent that only folds its items. */
    href?: string
    /** Decorative icon before the label. */
    icon?: ReactNode
    id: string
    items?: NavigationTreeItemSchema[]
    /** Trailing content, such as a count. Keep it static: the row is the link. */
    slotRight?: ReactNode
    /** The row's label, also used for typeahead. */
    textValue: string
    /** `category` labels a group in small type, and folds it without an indent. */
    variant?: 'category' | 'item'
}

export interface OptionsItemSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
> extends AriaItemProps<TValue>,
        OptionSchemaBase<TType, TItemId> {
    children?: ReactNode
    description?: string
    href?: string
    icon?: ReactNode
    id: TItemId
    intent?: Intent
    items?: never
    textValue: string
}

export type OptionsSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
> = OptionsItemSchema<TType, TItemId, TValue> | OptionsSectionSchema<TType, TItemId, TValue>

export interface OptionsSectionSchema<
    TType extends OptionType,
    TItemId extends string = string,
    TValue extends object = object,
> extends AriaSectionProps<OptionsItemSchema<TType, TItemId, TValue>>,
        OptionSchemaBase<TType, TItemId> {
    children?: never
    description?: never
    href?: never
    icon?: ReactNode
    id: string
    intent?: never
    items?: OptionsItemSchema<TType, TItemId, TValue>[]
    textValue?: string
}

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
    children?: ReactNode
    description?: string
    href?: string
    icon?: ReactNode
    id: string | TItemId
    intent?: Intent
    items?: OptionSchemaBase<TType, TItemId>[]
    textValue?: string
}
