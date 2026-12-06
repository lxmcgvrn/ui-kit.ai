import type { ComponentProps, ReactNode, RefObject } from 'react'
import type { Key as RACKey, Selection as RACSelection } from 'react-aria-components'

import { LucidePlus } from 'lucide-react'
import { createContext, isValidElement, useContext, useMemo, useRef, useState } from 'react'
import {
  createBranchComponent,
  createLeafComponent,
  Collection as RACCollection,
  CollectionBuilder as RACCollectionBuilder,
} from 'react-aria-components'

import type { SlotNodeProps } from '../lib/types/slotted-node'
import type { MenuItemProps } from '../menu/menu'

import { AnimatedText } from '../animated-text/animated-text'
import { TransitionGroup } from '../lib/transition-group'
import { Menu, MenuItem, MenuTrigger, SubmenuTrigger } from '../menu/menu'
import { Popover } from '../popover/popover'
import { Tag, TagButton, TagCloseButton } from '../tag/tag'

export interface FilterGroupProps {
  /** The `FilterGroupItem`s people can pick. */
  children: ReactNode

  /** Decorative icon, shown in the menu and on the tag. */
  icon?: ReactNode

  /** Matches the `id` of a filter in the `FilterMenu` value. */
  id: string

  /** Names the property, e.g. "State". */
  textValue: string
}

/** An applied filter. A row matches when it has any of the values. */
export interface FilterValue {
  /** The `id` of the `FilterGroup`. */
  id: string

  /** The `id` of each picked `FilterGroupItem`, in the order people picked them. */
  values: string[]
}

/** A property people can filter by. Its children are the values it offers. */
export const FilterGroup = createBranchComponent<unknown, FilterGroupProps, HTMLElement>('filter-group', renderNothing)

export interface FilterGroupItemProps extends Pick<MenuItemProps, 'description' | 'icon' | 'textValue'> {
  /** The value's label in the menu. Text children also label the tag. */
  children: ReactNode

  /** Matches an entry in a filter's `values`. */
  id: string
}

/** A value a `FilterGroup` offers. */
export const FilterGroupItem = createLeafComponent<unknown, FilterGroupItemProps, HTMLElement>('filter-group-item', renderNothing)

export interface FilterMenuProps {
  /** The `FilterGroup`s people can filter by. */
  children: ReactNode

  /** Receives the next filters after each add, change or removal. */
  onChange: (value: FilterValue[]) => void

  /** The applied filters, oldest first. */
  value: FilterValue[]
}

const FilterMenuPropsContext = createContext<null | Omit<FilterMenuProps, 'children'>>(null)
FilterMenuPropsContext.displayName = 'FilterMenuPropsContext'

/**
 * A tag for each applied filter, and a menu to add more.
 * @remarks Renders no wrapper, so the tags flow into the parent's flex row.
 */
export function FilterMenu({ children, onChange, value }: FilterMenuProps) {
  const props = useMemo(() => ({ onChange, value }), [onChange, value])

  return (
    <FilterMenuPropsContext value={props}>
      <RACCollectionBuilder content={<RACCollection>{children}</RACCollection>}>{renderFilterRow}</RACCollectionBuilder>
    </FilterMenuPropsContext>
  )
}
FilterMenu.displayName = 'FilterMenu'

/** Holds every `FilterGroup` and `FilterGroupItem`, each keyed by its `id`. */
interface FilterCollection {
  [Symbol.iterator]: () => Iterator<FilterNode>
  getChildren: (key: RACKey) => Iterable<FilterNode>
  getItem: (key: RACKey) => FilterNode | null
}

interface FilterMenuState {
  collection: FilterCollection

  /** Replaces the filter with the same `id`. Empty `values` removes it. */
  setFilter: (filter: FilterValue) => void

  /** The "Add filter" button, which takes focus as tags go. */
  triggerRef: RefObject<HTMLButtonElement | null>
  value: FilterValue[]
}

/** The parts of a React Aria collection node the menu reads. */
interface FilterNode {
  key: RACKey
  props?: { description?: ReactNode; icon?: ReactNode }
  rendered: ReactNode
  textValue: string
  type: string
}

const FilterMenuStateContext = createContext<FilterMenuState | null>(null)
FilterMenuStateContext.displayName = 'FilterMenuStateContext'

interface FilterRowProps {
  collection: FilterCollection
}

/** The tags and the "Add filter" button, built from the `FilterGroup` collection. */
function FilterRow({ collection }: FilterRowProps) {
  const menuProps = useContext(FilterMenuPropsContext)
  if (menuProps == null) throw new Error('FilterRow must be inside a FilterMenu.')
  const { onChange, value } = menuProps
  const triggerRef = useRef<HTMLButtonElement>(null)

  const state = useMemo<FilterMenuState>(() => {
    const setFilter = (next: FilterValue) => {
      const others = value.filter((filter) => filter.id !== next.id)
      const isApplied = others.length < value.length
      if (next.values.length === 0) onChange(others)
      else onChange(isApplied ? value.map((filter) => (filter.id === next.id ? next : filter)) : [...value, next])
    }

    return { collection, setFilter, triggerRef, value }
  }, [collection, onChange, value])

  return (
    <FilterMenuStateContext value={state}>
      <FilterTags />
      <AddFilterMenu />
    </FilterMenuStateContext>
  )
}
FilterRow.displayName = 'FilterRow'

/** Opens the menu. Always last in the row, and never changes size. */
function AddFilterButton() {
  const { triggerRef } = useFilterMenuState()

  return (
    <Tag isDashed>
      <TagButton
        ref={triggerRef}
        slotLeft={<LucidePlus />}
      >
        Add filter
      </TagButton>
    </Tag>
  )
}
AddFilterButton.displayName = 'AddFilterButton'

/** Opens a menu with a submenu of values for each filter. */
function AddFilterMenu() {
  const { collection } = useFilterMenuState()
  const [isPicking, setIsPicking] = useState(false)

  const onOpenChange = (isOpen: boolean) => {
    if (!isOpen) setIsPicking(false)
  }

  const onPicked = () => {
    setIsPicking(true)
  }

  return (
    <MenuTrigger onOpenChange={onOpenChange}>
      <AddFilterButton />
      {/* Holds still once people pick, so items stay under the pointer as tags shift. */}
      <Popover
        placement='bottom start'
        shouldUpdatePosition={!isPicking}
      >
        <Menu aria-label='Filters'>
          {[...collection].map((group) => (
            <SubmenuTrigger key={group.key}>
              <MenuItem
                icon={group.props?.icon}
                id={group.key}
                textValue={group.textValue}
              >
                {group.textValue}
              </MenuItem>
              <Popover>
                <FilterValuesMenu
                  group={group}
                  onPicked={onPicked}
                />
              </Popover>
            </SubmenuTrigger>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}
AddFilterMenu.displayName = 'AddFilterMenu'

/** A tag for each applied filter. Animates them in and out. */
function FilterTags() {
  const { collection, value } = useFilterMenuState()

  return (
    <TransitionGroup>
      {value.map((filter) => {
        const group = collection.getItem(filter.id)
        // Item ids share the collection's keys, so check the id names a group.
        return group?.type === 'filter-group' ? (
          <FilterTag
            filter={filter}
            group={group}
            key={filter.id}
          />
        ) : null
      })}
    </TransitionGroup>
  )
}
FilterTags.displayName = 'FilterTags'

interface FilterTagProps extends ComponentProps<'div'> {
  filter: FilterValue
  group: FilterNode
}

/** Shows an applied filter as a tag. Its button opens a menu to change the values. */
function FilterTag({ filter, group, ...props }: FilterTagProps) {
  const { collection, setFilter, triggerRef } = useFilterMenuState()
  const icon = group.props?.icon

  const onRemove = () => {
    // The tag goes inert, so move focus first.
    triggerRef.current?.focus()
    setFilter({ id: filter.id, values: [] })
  }

  return (
    <Tag
      {...props}
      aria-label={`${group.textValue} filter`}
      role='group'
    >
      <MenuTrigger>
        <TagButton slotLeft={isValidElement<SlotNodeProps>(icon) ? icon : undefined}>
          <AnimatedText>{describeFilter(collection, filter)}</AnimatedText>
        </TagButton>
        <Popover placement='bottom start'>
          <FilterValuesMenu group={group} />
        </Popover>
      </MenuTrigger>
      <TagCloseButton
        aria-label={`Remove ${group.textValue} filter`}
        onPress={onRemove}
      />
    </Tag>
  )
}
FilterTag.displayName = 'FilterTag'

interface FilterValuesMenuProps {
  group: FilterNode

  /** Called after each pick. */
  onPicked?: () => void
}

/** Toggles a filter's values. The first pick adds it; clearing removes it. */
function FilterValuesMenu({ group, onPicked }: FilterValuesMenuProps) {
  const { collection, setFilter, value } = useFilterMenuState()
  const id = String(group.key)
  const filter = value.find((applied) => applied.id === id)
  const items = [...collection.getChildren(group.key)]

  // React Aria keeps earlier picks first, so a new pick adds to the end of the tag.
  const onSelectionChange = (keys: RACSelection) => {
    setFilter({ id, values: [...(keys === 'all' ? items.map(toKey) : keys)].map(String) })
    onPicked?.()
  }

  return (
    <Menu
      aria-label={group.textValue}
      items={items}
      onSelectionChange={onSelectionChange}
      selectedKeys={filter?.values ?? []}
      selectionMode='multiple'
    >
      {renderFilterOption}
    </Menu>
  )
}
FilterValuesMenu.displayName = 'FilterValuesMenu'

/** The picked labels, in pick order. */
function describeFilter(collection: FilterCollection, filter: FilterValue) {
  return filter.values.flatMap((id) => collection.getItem(id)?.textValue ?? []).join(', ')
}

function renderFilterOption(item: FilterNode) {
  return (
    <MenuItem
      description={item.props?.description}
      icon={item.props?.icon}
      textValue={item.textValue}
    >
      {item.rendered}
    </MenuItem>
  )
}

function renderFilterRow(collection: FilterCollection) {
  return <FilterRow collection={collection} />
}

/** `FilterGroup` and `FilterGroupItem` describe the collection, and render nothing. */
function renderNothing() {
  return null
}

function toKey(node: FilterNode) {
  return node.key
}

function useFilterMenuState() {
  const state = useContext(FilterMenuStateContext)
  if (state == null) throw new Error('Filter components must be inside a FilterMenu.')
  return state
}
