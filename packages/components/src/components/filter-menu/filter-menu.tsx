import type { ReactNode, RefObject } from 'react'
import type { Key as RACKey, Selection as RACSelection } from 'react-aria-components'

import { LucidePlus, LucideX } from 'lucide-react'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  createBranchComponent,
  createLeafComponent,
  Button as RACButton,
  Collection as RACCollection,
  CollectionBuilder as RACCollectionBuilder,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

import type { MenuItemProps } from '../menu/menu'

import { AnimatedText } from '../animated-text/animated-text'
import { Menu, MenuItem, MenuTrigger, SubmenuTrigger } from '../menu/menu'
import { Popover } from '../popover/popover'
import { useFitWidth } from './lib/use-fit-width'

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

interface FilterCollection {
  [Symbol.iterator]: () => Iterator<FilterNode>
  getChildren: (key: RACKey) => Iterable<FilterNode>
}

interface FilterDefinition {
  icon: ReactNode
  id: string
  label: string
  options: FilterOption[]
}

interface FilterMenuState {
  filters: FilterDefinition[]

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
}

interface FilterOption {
  children: ReactNode
  description: ReactNode
  icon: ReactNode
  id: string
  textValue: string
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
  const filters = useMemo(() => toDefinitions(collection), [collection])

  const state = useMemo<FilterMenuState>(() => {
    const setFilter = (next: FilterValue) => {
      const others = value.filter((filter) => filter.id !== next.id)
      const isApplied = others.length < value.length
      if (next.values.length === 0) onChange(others)
      else onChange(isApplied ? value.map((filter) => (filter.id === next.id ? next : filter)) : [...value, next])
    }

    return { filters, setFilter, triggerRef, value }
  }, [filters, onChange, value])

  return (
    <FilterMenuStateContext value={state}>
      <FilterTags />
      <AddFilterMenu />
    </FilterMenuStateContext>
  )
}
FilterRow.displayName = 'FilterRow'

/** Lays the content out at its natural width, for `useFitWidth` to measure. */
const contentStyles = tv({ base: 'flex h-full w-max shrink-0 items-center' })

const addFilterContentStyles = tv({
  extend: contentStyles,
  variants: {
    // Squares the button off at the field height, as `Button`'s `isIcon` does.
    isIcon: {
      false: 'px-2.5',
      true: 'px-1.75',
    },
  },
})

const addFilterButtonStyles = tv({
  base: [
    'inline-flex h-(--height-ui-element) shrink-0 items-center',
    'border-field bg-base rounded-full border border-dashed',
    // Clips the label as it collapses. Unlike `hidden`, it never scrolls to focus.
    'overflow-clip',
    'text-lo-contrast text-sm font-medium',
    'hover:bg-tint pressed:bg-tint cursor-pointer',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
    // transition
    'ease-out-expo transition-[width] duration-500',
    'motion-reduce:transition-none',
  ],
})

const addFilterLabelStyles = tv({
  variants: {
    isIcon: {
      false: 'ps-1.5 pe-0.5',
    },
  },
})

/** Opens the menu. Collapses to its icon once a filter applies. */
function AddFilterButton() {
  const { triggerRef, value } = useFilterMenuState()
  const contentRef = useRef<HTMLSpanElement>(null)
  const isCollapsed = value.length > 0
  useFitWidth({ contentRef, ref: triggerRef })

  return (
    <RACButton
      aria-label='Add filter'
      className={addFilterButtonStyles()}
      ref={triggerRef}
    >
      <span
        className={addFilterContentStyles({ isIcon: isCollapsed })}
        ref={contentRef}
      >
        <LucidePlus />
        {/* Fades the label back in, but not on mount. */}
        <AnimatedText className={addFilterLabelStyles({ isIcon: isCollapsed })}>{isCollapsed ? '' : 'Add filter'}</AnimatedText>
      </span>
    </RACButton>
  )
}
AddFilterButton.displayName = 'AddFilterButton'

/** Opens a menu with a submenu of values for each filter. */
function AddFilterMenu() {
  const { filters } = useFilterMenuState()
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
          {filters.map((definition) => (
            <SubmenuTrigger key={definition.id}>
              <MenuItem
                icon={definition.icon}
                id={definition.id}
                textValue={definition.label}
              >
                {definition.label}
              </MenuItem>
              <Popover>
                <FilterValuesMenu
                  definition={definition}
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

interface FilterEntry {
  filter: FilterValue

  /** Grows in from nothing on mount, rather than mounting in place. */
  growsIn: boolean
  isExiting: boolean
}

/** Outlasts the exit transition, so a tag unmounts once it takes no space. */
const EXIT_MS = 1000

/** A tag for each applied filter. Animates them in and out. */
function FilterTags() {
  const { filters, value } = useFilterMenuState()
  const [entries, setEntries] = useState(() => value.map((filter): FilterEntry => ({ filter, growsIn: false, isExiting: false })))
  const [renderedValue, setRenderedValue] = useState(value)
  const exitingIds = entries.flatMap((entry) => (entry.isExiting ? [entry.filter.id] : [])).join()

  if (renderedValue !== value) {
    setRenderedValue(value)
    setEntries(reconcileEntries(entries, value))
  }

  // Drops exiting tags once they take no space. Each new exit restarts the wait.
  useEffect(() => {
    if (exitingIds === '') return
    const timeout = setTimeout(() => {
      setEntries(dropExiting)
    }, EXIT_MS)
    return () => {
      clearTimeout(timeout)
    }
  }, [exitingIds])

  // A tag mounts with its element, so `useFitWidth` measures it on mount.
  return entries.map((entry) => {
    const definition = filters.find((candidate) => candidate.id === entry.filter.id)
    return definition == null ? null : (
      <FilterTag
        definition={definition}
        entry={entry}
        key={entry.filter.id}
      />
    )
  })
}
FilterTags.displayName = 'FilterTags'

const filterTagStyles = tv({
  base: [
    'inline-flex h-(--height-ui-element) shrink-0 items-center',
    'border-field rounded-full border',
    // Clips inside the rounded border. Unlike `hidden`, it never scrolls to focus.
    'overflow-clip',
    'text-lo-contrast text-sm font-medium',
    // transition
    'ease-out-expo transition-[width,margin-inline-end,opacity,filter] duration-500',
    'entering:starting:opacity-0 entering:starting:blur-[1px]',
    'exiting:opacity-0 exiting:blur-[1px]',
    'motion-reduce:transition-none',
  ],
})

interface FilterTagProps {
  definition: FilterDefinition
  entry: FilterEntry
}

/** Shows an applied filter as a tag. */
function FilterTag({ definition, entry }: FilterTagProps) {
  const { filter, growsIn, isExiting } = entry
  const tagRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)
  useFitWidth({ contentRef, growsIn, isCollapsed: isExiting, ref: tagRef })

  return (
    <div
      aria-hidden={isExiting || undefined}
      aria-label={`${definition.label} filter`}
      className={filterTagStyles()}
      data-entering={growsIn || undefined}
      data-exiting={isExiting || undefined}
      inert={isExiting}
      ref={tagRef}
      role='group'
    >
      <span
        className={contentStyles()}
        ref={contentRef}
      >
        <FilterTagValue
          definition={definition}
          filter={filter}
        />
        <FilterTagRemove
          definition={definition}
          filter={filter}
        />
      </span>
    </div>
  )
}
FilterTag.displayName = 'FilterTag'

interface FilterTagPartProps {
  definition: FilterDefinition
  filter: FilterValue
}

const filterTagValueStyles = tv({
  base: [
    'inline-flex h-full items-center gap-1.5',
    'rounded-s-full ps-2.5 pe-1',
    'cursor-pointer',
    // Insets the focus ring, which the tag would clip.
    '-outline-offset-2',
    'hover:bg-tint pressed:bg-tint transition-colors',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})

/** The filter's icon and picked values. Opens a menu to change them. */
function FilterTagValue({ definition, filter }: FilterTagPartProps) {
  return (
    <MenuTrigger>
      <RACButton className={filterTagValueStyles()}>
        {definition.icon}
        <AnimatedText>{describeFilter(definition, filter)}</AnimatedText>
      </RACButton>
      <Popover placement='bottom start'>
        <FilterValuesMenu definition={definition} />
      </Popover>
    </MenuTrigger>
  )
}
FilterTagValue.displayName = 'FilterTagValue'

const filterTagRemoveStyles = tv({
  base: [
    'inline-flex h-full items-center',
    'rounded-e-full ps-1 pe-2.5',
    'hover:text-hi-contrast cursor-pointer transition-colors',
    // Insets the focus ring, which the tag would clip.
    '-outline-offset-2',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})

/** Removes the filter. */
function FilterTagRemove({ definition, filter }: FilterTagPartProps) {
  const { setFilter, triggerRef } = useFilterMenuState()

  const onPress = () => {
    // The tag goes inert, so move focus first.
    triggerRef.current?.focus()
    setFilter({ id: filter.id, values: [] })
  }

  return (
    <RACButton
      aria-label={`Remove ${definition.label} filter`}
      className={filterTagRemoveStyles()}
      onPress={onPress}
    >
      <LucideX />
    </RACButton>
  )
}
FilterTagRemove.displayName = 'FilterTagRemove'

interface FilterValuesMenuProps {
  definition: FilterDefinition

  /** Called after each pick. */
  onPicked?: () => void
}

/** Toggles a filter's values. The first pick adds it; clearing removes it. */
function FilterValuesMenu({ definition, onPicked }: FilterValuesMenuProps) {
  const { setFilter, value } = useFilterMenuState()
  const filter = value.find((applied) => applied.id === definition.id)

  // React Aria keeps earlier picks first, so a new pick adds to the end of the tag.
  const onSelectionChange = (keys: RACSelection) => {
    setFilter({ id: definition.id, values: keys === 'all' ? definition.options.map((option) => option.id) : [...keys].map(String) })
    onPicked?.()
  }

  return (
    <Menu
      aria-label={definition.label}
      items={definition.options}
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
function describeFilter(definition: FilterDefinition, filter: FilterValue) {
  return filter.values
    .flatMap((id) => definition.options.filter((option) => option.id === id))
    .map((option) => option.textValue)
    .join(', ')
}

function dropExiting(entries: FilterEntry[]) {
  return entries.filter((entry) => !entry.isExiting)
}

/** Marks filters gone from `value` as exiting, and appends new ones to grow in. */
function reconcileEntries(entries: FilterEntry[], value: FilterValue[]): FilterEntry[] {
  const byId = new Map(value.map((filter) => [filter.id, filter]))

  const kept = entries.map((entry): FilterEntry => {
    const filter = byId.get(entry.filter.id)
    if (filter == null) return entry.isExiting ? entry : { ...entry, isExiting: true }
    return filter === entry.filter && !entry.isExiting ? entry : { ...entry, filter, isExiting: false }
  })

  const added = value
    .filter((filter) => !entries.some((entry) => entry.filter.id === filter.id))
    .map((filter): FilterEntry => ({ filter, growsIn: true, isExiting: false }))

  return [...kept, ...added]
}

function renderFilterOption(option: FilterOption) {
  return (
    <MenuItem
      description={option.description}
      icon={option.icon}
      textValue={option.textValue}
    >
      {option.children}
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

/** Reads each `FilterGroup` and its items out of the collection. */
function toDefinitions(collection: FilterCollection): FilterDefinition[] {
  return [...collection].map((group) => ({
    icon: group.props?.icon,
    id: String(group.key),
    label: group.textValue,
    options: [...collection.getChildren(group.key)].map(toOption),
  }))
}

function toOption(item: FilterNode): FilterOption {
  return {
    children: item.rendered,
    description: item.props?.description,
    icon: item.props?.icon,
    id: String(item.key),
    textValue: item.textValue,
  }
}

function useFilterMenuState() {
  const state = useContext(FilterMenuStateContext)
  if (state == null) throw new Error('Filter components must be inside a FilterMenu.')
  return state
}
