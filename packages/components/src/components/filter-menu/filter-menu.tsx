import type { ReactNode } from 'react'
import type { Key as RACKey, Selection as RACSelection } from 'react-aria-components'

import { LucideChevronDown } from 'lucide-react'
import { createContext, useContext, useMemo, useRef } from 'react'
import {
  createBranchComponent,
  createLeafComponent,
  Collection as RACCollection,
  CollectionBuilder as RACCollectionBuilder,
} from 'react-aria-components'

import type { MenuItemProps } from '../menu/menu'

import { AnimatedText } from '../animated-text/animated-text'
import { Menu, MenuItem, MenuTrigger } from '../menu/menu'
import { Popover } from '../popover/popover'
import { Tag, TagButton, TagCloseButton } from '../tag/tag'

/* -------------------------------------------------------------------------------------------------
 * Filter menu
 * -----------------------------------------------------------------------------------------------*/

export interface FilterMenuProps {
  /** The `FilterGroup`s people can filter by. */
  children: ReactNode

  /** Receives the next filters after each change or removal. */
  onChange: (value: FilterValue[]) => void

  /** The applied filters, oldest first. */
  value: FilterValue[]
}

/**
 * A pill for each `FilterGroup`, which opens a menu of its values.
 * @remarks Renders no wrapper, so the pills flow into the parent's flex row.
 */
export function FilterMenu({ children, onChange, value }: FilterMenuProps) {
  return (
    <RACCollectionBuilder content={<RACCollection>{children}</RACCollection>}>
      {(collection: FilterCollection) => (
        <FilterPills
          collection={collection}
          onChange={onChange}
          value={value}
        />
      )}
    </RACCollectionBuilder>
  )
}
FilterMenu.displayName = 'FilterMenu'

/** Holds every `FilterGroup` and `FilterGroupItem`, each keyed by its `id`. */
interface FilterCollection {
  [Symbol.iterator]: () => Iterator<FilterNode>
  getChildren: (key: RACKey) => Iterable<FilterNode>
  getItem: (key: RACKey) => FilterNode | null
}

/** The parts of a React Aria collection node the menu reads. */
interface FilterNode {
  key: RACKey
  props?: {
    description?: ReactNode
    icon?: ReactNode
    onAction?: () => void
    selectionMode?: FilterGroupProps['selectionMode']
  }
  rendered: ReactNode
  textValue: string
  type: string
}

interface FilterPillsProps extends Omit<FilterMenuProps, 'children'> {
  collection: FilterCollection
}

/** A pill for each group, in the order you write them. */
function FilterPills({ collection, onChange, value }: FilterPillsProps) {
  const state = useMemo<FilterMenuState>(() => {
    const setFilter = (next: FilterValue) => {
      const others = value.filter((filter) => filter.id !== next.id)
      const isApplied = others.length < value.length
      if (next.values.length === 0) onChange(others)
      else onChange(isApplied ? value.map((filter) => (filter.id === next.id ? next : filter)) : [...value, next])
    }

    return { collection, setFilter, value }
  }, [collection, onChange, value])

  return (
    <FilterMenuStateContext value={state}>
      {[...collection].map((group) => (
        <FilterPill
          group={group}
          key={group.key}
        />
      ))}
    </FilterMenuStateContext>
  )
}
FilterPills.displayName = 'FilterPills'

interface FilterMenuState {
  collection: FilterCollection

  /** Replaces the filter with the same `id`. Empty `values` removes it. */
  setFilter: (filter: FilterValue) => void
  value: FilterValue[]
}

const FilterMenuStateContext = createContext<FilterMenuState | null>(null)
FilterMenuStateContext.displayName = 'FilterMenuStateContext'

interface FilterPillProps {
  group: FilterNode
}

/** Names its group, dashed, until a value applies. Then lists the values. */
function FilterPill({ group }: FilterPillProps) {
  const { collection, setFilter, value } = useFilterMenuState()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const id = String(group.key)
  const filter = value.find((applied) => applied.id === id)

  const onRemove = () => {
    // The close button goes, so hand focus to the pill's own button.
    buttonRef.current?.focus()
    setFilter({ id, values: [] })
  }

  // One shape in both states, so the trigger and its open menu survive a pick.
  return (
    <Tag
      aria-label={filter == null ? undefined : `${group.textValue} filter`}
      isEmpty={filter == null}
      role={filter == null ? undefined : 'group'}
      size='lg'
    >
      <MenuTrigger>
        <TagButton
          ref={buttonRef}
          slotRight={filter == null ? <LucideChevronDown /> : undefined}
        >
          {filter == null ? (
            group.textValue
          ) : (
            <>
              <span className='text-lo-contrast'>{group.textValue}:</span> <AnimatedText>{describeFilter(collection, filter)}</AnimatedText>
            </>
          )}
        </TagButton>
        <FilterValuesPopover group={group} />
      </MenuTrigger>
      {filter == null ? null : <TagCloseButton onPress={onRemove} />}
    </Tag>
  )
}
FilterPill.displayName = 'FilterPill'

function useFilterMenuState() {
  const state = useContext(FilterMenuStateContext)
  if (state == null) throw new Error('Filter components must be inside a FilterMenu.')
  return state
}

/** The picked labels, in pick order. */
function describeFilter(collection: FilterCollection, filter: FilterValue) {
  return filter.values.flatMap((id) => collection.getItem(id)?.textValue ?? []).join(', ')
}

interface FilterValuesPopoverProps {
  group: FilterNode
}

/** Toggles a group's values. The first pick applies it; clearing removes it. */
function FilterValuesPopover({ group }: FilterValuesPopoverProps) {
  const { collection, setFilter, value } = useFilterMenuState()
  const id = String(group.key)
  const filter = value.find((applied) => applied.id === id)
  const items = [...collection.getChildren(group.key)]

  // React Aria keeps earlier picks first, so a new pick adds to the end of the pill.
  const onSelectionChange = (keys: RACSelection) => {
    const values = [...(keys === 'all' ? items.map((item) => item.key) : keys)].map(String)
    const previous = filter?.values ?? []
    const toggled = values.find((value) => !previous.includes(value)) ?? previous.find((value) => !values.includes(value))
    const onAction = toggled == null ? undefined : collection.getItem(toggled)?.props?.onAction

    if (onAction == null) setFilter({ id, values })
    else onAction()
  }

  return (
    <Popover placement='bottom start'>
      <Menu
        aria-label={group.textValue}
        items={items}
        onSelectionChange={onSelectionChange}
        selectedKeys={filter?.values ?? []}
        selectionMode={group.props?.selectionMode ?? 'multiple'}
      >
        {(item) => (
          <MenuItem
            description={item.props?.description}
            icon={item.props?.icon}
            shouldCloseOnSelect={item.props?.onAction == null ? undefined : true}
            textValue={item.textValue}
          >
            {item.rendered}
          </MenuItem>
        )}
      </Menu>
    </Popover>
  )
}
FilterValuesPopover.displayName = 'FilterValuesPopover'

/* -------------------------------------------------------------------------------------------------
 * Filter group
 * -----------------------------------------------------------------------------------------------*/

export interface FilterGroupProps {
  /** The `FilterGroupItem`s people can pick. */
  children: ReactNode

  /** Matches the `id` of a filter in the `FilterMenu` value. */
  id: string

  /** Lets people pick any number of values, or one. Defaults to `multiple`. */
  selectionMode?: 'multiple' | 'single'

  /** Names the property, e.g. "State". */
  textValue: string
}

/** A property people can filter by. Its children are the values it offers. */
export const FilterGroup = createBranchComponent<unknown, FilterGroupProps, HTMLElement>('filter-group', () => null)

/* -------------------------------------------------------------------------------------------------
 * Filter group item
 * -----------------------------------------------------------------------------------------------*/

export interface FilterGroupItemProps extends Pick<MenuItemProps, 'description' | 'icon' | 'textValue'> {
  /** The value's label in the menu. Text children also label the pill. */
  children: ReactNode

  /** Matches an entry in a filter's `values`. */
  id: string

  /**
   * Runs in place of a pick, and closes the menu, e.g. to ask for a custom value.
   * @remarks Apply the item's `id` yourself, and label it with `textValue`.
   */
  onAction?: () => void
}

/** A value a `FilterGroup` offers. */
export const FilterGroupItem = createLeafComponent<unknown, FilterGroupItemProps, HTMLElement>('filter-group-item', () => null)

/* -------------------------------------------------------------------------------------------------
 * Filter value
 * -----------------------------------------------------------------------------------------------*/

/** An applied filter. A row matches when it has any of the values. */
export interface FilterValue {
  /** The `id` of the `FilterGroup`. */
  id: string

  /** The `id` of each picked `FilterGroupItem`, in the order people picked them. */
  values: string[]
}
