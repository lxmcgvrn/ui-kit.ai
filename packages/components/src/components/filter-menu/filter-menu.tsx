import type { ReactNode, Ref, RefObject } from 'react'
import type { Key as RACKey, Selection as RACSelection } from 'react-aria-components'

import { LucidePlus, LucideX } from 'lucide-react'
import { LayoutGroup, motion, MotionConfig } from 'motion/react'
import { createContext, useContext, useMemo, useRef, useState } from 'react'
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
import { AnimatedItem, AnimatedList } from '../lib/animated-collection'
import { PILL_RADIUS, TRANSITION } from '../lib/motion'
import { tagContentStyles, tagRemoveStyles, tagStyles } from '../lib/styles/tag'
import { Menu, MenuItem, MenuTrigger, SubmenuTrigger } from '../menu/menu'
import { Popover } from '../popover/popover'
import { TagButton } from '../tag/tag'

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
      <MotionConfig
        reducedMotion='user'
        transition={TRANSITION}
      >
        {/* Animates the button along with the tags it follows. */}
        <LayoutGroup>
          <FilterTags />
          <AddFilterMenu />
        </LayoutGroup>
      </MotionConfig>
    </FilterMenuStateContext>
  )
}
FilterRow.displayName = 'FilterRow'

const MotionTagButton = motion.create(TagButton)

/** Opens the menu. Collapses to its icon once a filter applies. */
function AddFilterButton() {
  const { triggerRef, value } = useFilterMenuState()
  const isCollapsed = value.length > 0

  // `layout` scales the button. Content keeps its size and animates its position.
  return (
    <MotionTagButton
      aria-label='Add filter'
      isDashed
      isIcon={isCollapsed}
      layout
      ref={triggerRef}
      slotLeft={
        <motion.span layout='position'>
          <LucidePlus />
        </motion.span>
      }
      style={PILL_RADIUS}
    >
      <motion.span layout='position'>
        {/* Fades the label back in, but not on mount. */}
        <AnimatedText>{isCollapsed ? '' : 'Add filter'}</AnimatedText>
      </motion.span>
    </MotionTagButton>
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
    <AnimatedList>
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
    </AnimatedList>
  )
}
FilterTags.displayName = 'FilterTags'

interface FilterTagProps {
  filter: FilterValue
  group: FilterNode

  /** `popLayout` measures the leaving tag through it. */
  ref?: Ref<HTMLDivElement>
}

/** Shows an applied filter as a tag. */
function FilterTag({ filter, group, ref }: FilterTagProps) {
  // Its values change its width, so `layout` animates size as well as position.
  return (
    <AnimatedItem
      aria-label={`${group.textValue} filter`}
      className={tagStyles()}
      layout
      ref={ref}
      role='group'
      style={PILL_RADIUS}
    >
      {/* The value button fills the start, so it takes the start padding. */}
      <motion.span
        className={tagContentStyles({ className: 'ps-0' })}
        layout='position'
      >
        <FilterTagValue
          filter={filter}
          group={group}
        />
        <FilterTagRemove
          filter={filter}
          group={group}
        />
      </motion.span>
    </AnimatedItem>
  )
}
FilterTag.displayName = 'FilterTag'

interface FilterTagPartProps {
  filter: FilterValue
  group: FilterNode
}

const filterTagValueStyles = tv({
  base: [
    'inline-flex h-full items-center gap-1.5',
    'rounded-s-full ps-1.5 pe-0.5',
    'cursor-pointer',
    // Insets the focus ring, which the tag would clip.
    '-outline-offset-2',
    'hover:bg-tint pressed:bg-tint transition-colors',
  ],
})

/** The filter's icon and picked values. Opens a menu to change them. */
function FilterTagValue({ filter, group }: FilterTagPartProps) {
  const { collection } = useFilterMenuState()

  return (
    <MenuTrigger>
      <RACButton className={filterTagValueStyles()}>
        {group.props?.icon}
        <AnimatedText>{describeFilter(collection, filter)}</AnimatedText>
      </RACButton>
      <Popover placement='bottom start'>
        <FilterValuesMenu group={group} />
      </Popover>
    </MenuTrigger>
  )
}
FilterTagValue.displayName = 'FilterTagValue'

/** Removes the filter. */
function FilterTagRemove({ filter, group }: FilterTagPartProps) {
  const { setFilter, triggerRef } = useFilterMenuState()

  const onPress = () => {
    // The tag goes inert, so move focus first.
    triggerRef.current?.focus()
    setFilter({ id: filter.id, values: [] })
  }

  return (
    <RACButton
      aria-label={`Remove ${group.textValue} filter`}
      className={tagRemoveStyles()}
      data-slot='slot-right'
      onPress={onPress}
    >
      <LucideX />
    </RACButton>
  )
}
FilterTagRemove.displayName = 'FilterTagRemove'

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
