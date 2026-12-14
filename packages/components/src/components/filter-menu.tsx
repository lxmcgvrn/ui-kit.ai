import type { Selection as AriaSelection } from 'react-aria-components'

import { ChevronDown, X } from 'lucide-react'
import { useRef } from 'react'
import { Button as AriaButton } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import type { OptionsItemSchema, OptionsSectionSchema } from '../types/options'

import { AnimatedText } from './animated-text'
import { Menu, MenuTrigger } from './menu'
import { Popover } from './popover'
import { Tag } from './tag'
import { Tooltip, TooltipTrigger } from './tooltip'

/**
 * A property people can filter by, such as "Status", and the values it offers.
 */
export interface FilterGroupSchema
    extends Omit<OptionsSectionSchema<'menu'>, 'items' | 'textValue'> {
    /**
     * The values people can pick. An item with `onAction` runs it in place of
     * a pick, e.g. to ask for a custom value. Apply its `id` yourself, and
     * label it with `textValue`.
     */
    items: OptionsItemSchema<'menu'>[]
    /**
     * Lets people pick any number of values, or one. Defaults to `multiple`.
     */
    selectionMode?: 'multiple' | 'single'
    /**
     * Names the property on its pill and menu.
     */
    textValue: string
}

/**
 * Props for a `FilterMenu`.
 */
export interface FilterMenuProps {
    /**
     * The groups people can filter by, each shown as a pill.
     */
    items: FilterGroupSchema[]
    /**
     * Receives the next filters after each change or removal.
     */
    onChange: (value: FilterValue[]) => void
    /**
     * The applied filters, oldest first.
     */
    value: FilterValue[]
}

/**
 * An applied filter. A row matches when it has any of the values.
 */
export interface FilterValue {
    /**
     * The `id` of the group.
     */
    id: string
    /**
     * The `id` of each picked item, in the order people picked them.
     */
    values: string[]
}

/**
 * A pill for each filter group, which opens a menu of its values. Renders no
 * wrapper, so the pills flow into the parent's flex row.
 */
export function FilterMenu({ items, onChange, value }: FilterMenuProps) {
    // Replaces the filter with the same `id`. Empty `values` removes it.
    const setFilter = (next: FilterValue) => {
        const others = value.filter((filter) => filter.id !== next.id)
        if (next.values.length === 0) onChange(others)
        else if (others.length < value.length)
            onChange(value.map((filter) => (filter.id === next.id ? next : filter)))
        else onChange([...value, next])
    }

    return items.map((group) => (
        <FilterPill
            filter={value.find((filter) => filter.id === group.id)}
            group={group}
            key={group.id}
            setFilter={setFilter}
        />
    ))
}
FilterMenu.displayName = 'FilterMenu'

type FilterPillProps = {
    filter: FilterValue | undefined
    group: FilterGroupSchema
    setFilter: (filter: FilterValue) => void
}

const pillStyles = tv({
    base: 'gap-0 p-0',
    variants: {
        isEmpty: {
            true: 'hover:bg-tint bg-transparent',
        },
    },
})

const triggerStyles = tv({
    base: [
        'flex h-full items-center gap-1.5 rounded-full px-3',
        'cursor-pointer',
        // Leaves a gap before the remove button.
        'not-last:pr-1',
    ],
    variants: {
        hasIcon: {
            true: 'pl-2.5',
        },
        isEmpty: {
            true: 'pr-2.5',
        },
    },
})

/**
 * Names its group, dashed, until a value applies. Then lists the values.
 */
function FilterPill({ filter, group, setFilter }: FilterPillProps) {
    const triggerRef = useRef<HTMLButtonElement>(null)
    const isEmpty = filter == null

    const onRemove = () => {
        // The remove button goes, so hand focus to the pill's trigger.
        triggerRef.current?.focus()
        setFilter({ id: group.id, values: [] })
    }

    // One shape in both states, so the trigger and its open menu survive a pick.
    return (
        <Tag
            aria-label={isEmpty ? undefined : `${group.textValue} filter`}
            className={pillStyles({ isEmpty })}
            isDashed={isEmpty}
            role={isEmpty ? undefined : 'group'}
            size='lg'
        >
            <MenuTrigger>
                <AriaButton
                    className={triggerStyles({ hasIcon: group.icon != null, isEmpty })}
                    ref={triggerRef}
                >
                    {group.icon}
                    {isEmpty ? (
                        group.textValue
                    ) : (
                        <span>
                            {group.textValue}:{' '}
                            <AnimatedText className='text-hi-contrast'>
                                {describeFilter(group, filter)}
                            </AnimatedText>
                        </span>
                    )}
                    {isEmpty ? <ChevronDown aria-hidden /> : null}
                </AriaButton>
                <FilterValuesPopover
                    filter={filter}
                    group={group}
                    setFilter={setFilter}
                />
            </MenuTrigger>
            {isEmpty ? null : <FilterPillRemoveButton onPress={onRemove} />}
        </Tag>
    )
}
FilterPill.displayName = 'FilterPill'

/**
 * The picked labels, in pick order.
 */
function describeFilter(group: FilterGroupSchema, filter: FilterValue) {
    return filter.values
        .flatMap((id) => group.items.find((item) => item.id === id)?.textValue ?? [])
        .join(', ')
}

/**
 * Toggles a group's values. The first pick applies it; clearing removes it.
 */
function FilterValuesPopover({ filter, group, setFilter }: FilterPillProps) {
    // Menu would run `onAction` and toggle the item too, so it runs from here.
    const items = group.items.map(({ onAction, ...item }) =>
        onAction == null ? item : { shouldCloseOnSelect: true, ...item }
    )

    const actionOf = (id: string | undefined) =>
        group.items.find((item) => item.id === id)?.onAction

    // A new pick goes to the end, so values stay in pick order.
    const onSelectionChange = (keys: AriaSelection) => {
        const picked = [...(keys === 'all' ? items.map((item) => item.id) : keys)].map(String)
        const previous = filter?.values ?? []
        const added = picked.filter((id) => !previous.includes(id))
        const toggled = added.length > 0 ? added : previous.filter((id) => !picked.includes(id))

        // Only a single pick runs an action. Select-all and ranges skip them.
        const onAction = toggled.length === 1 ? actionOf(toggled[0]) : undefined
        if (onAction != null) {
            onAction()
            return
        }

        setFilter({
            id: group.id,
            values: [
                ...previous.filter((id) => picked.includes(id)),
                ...added.filter((id) => actionOf(id) == null),
            ],
        })
    }

    return (
        <Popover placement='bottom start'>
            <Menu
                aria-label={group.textValue}
                items={items}
                onSelectionChange={onSelectionChange}
                selectedKeys={filter?.values ?? []}
                selectionMode={group.selectionMode ?? 'multiple'}
            />
        </Popover>
    )
}
FilterValuesPopover.displayName = 'FilterValuesPopover'

/**
 * Clears its pill's filter. Labelled "Remove"; the pill says what goes.
 */
function FilterPillRemoveButton({ onPress }: { onPress: () => void }) {
    return (
        <TooltipTrigger>
            <AriaButton
                aria-label='Remove'
                className='mr-2 flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full opacity-60
                    transition-opacity hover:opacity-100'
                onPress={onPress}
            >
                <X aria-hidden />
            </AriaButton>
            <Tooltip placement='top'>Remove</Tooltip>
        </TooltipTrigger>
    )
}
FilterPillRemoveButton.displayName = 'FilterPillRemoveButton'
