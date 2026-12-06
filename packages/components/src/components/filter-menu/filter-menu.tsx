import type { ReactNode, RefObject } from 'react'
import type { Key as RACKey, PressEvent as RACPressEvent, Selection as RACSelection } from 'react-aria-components'

import { LucidePlus, LucideX } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  createBranchComponent,
  createLeafComponent,
  Button as RACButton,
  Collection as RACCollection,
  CollectionBuilder as RACCollectionBuilder,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

import type { MenuItemProps, MenuProps } from '../menu/menu'
import type { PopoverProps } from '../popover/popover'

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
  closeMenu: () => void

  /** The empty pill, which turns into the first tag and keeps its menu in place. */
  emptyAnchorRef: RefObject<HTMLDivElement | null>
  filters: FilterDefinition[]
  menu: MenuState

  /** The plus button, which takes focus as tags go. */
  moreRef: RefObject<HTMLButtonElement | null>
  openMenu: (anchor: MenuState['anchor'], autoFocus?: MenuState['autoFocus']) => void

  /** The empty pill's button, which takes focus back when the last filter goes. */
  pillRef: RefObject<HTMLButtonElement | null>

  /** Replaces the filter with the same `id`. Empty `values` removes it. */
  setFilter: (filter: FilterValue) => void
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

/** Where the filter menu opened, and how it focuses. */
interface MenuState {
  anchor: 'empty' | 'more'

  /** Set by the empty pill. The plus button's `MenuTrigger` sets its own. */
  autoFocus?: MenuProps['autoFocus']
  isOpen: boolean
}

const FilterMenuStateContext = createContext<FilterMenuState | null>(null)
FilterMenuStateContext.displayName = 'FilterMenuStateContext'

interface FilterRowProps {
  collection: FilterCollection
}

/** The tags and the plus button, built from the `FilterGroup` collection. */
function FilterRow({ collection }: FilterRowProps) {
  const menuProps = useContext(FilterMenuPropsContext)
  if (menuProps == null) throw new Error('FilterRow must be inside a FilterMenu.')
  const { onChange, value } = menuProps
  const [menu, setMenu] = useState<MenuState>({ anchor: 'more', isOpen: false })
  const emptyAnchorRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLButtonElement>(null)
  const pillRef = useRef<HTMLButtonElement>(null)
  const filters = useMemo(() => toDefinitions(collection), [collection])

  const openMenu = useCallback((anchor: MenuState['anchor'], autoFocus?: MenuState['autoFocus']) => {
    setMenu({ anchor, autoFocus, isOpen: true })
  }, [])

  // Keeps the anchor, so the menu leaves from where it opened.
  const closeMenu = useCallback(() => {
    setMenu((current) => ({ ...current, isOpen: false }))
  }, [])

  const state = useMemo<FilterMenuState>(() => {
    const setFilter = (next: FilterValue) => {
      onChange(next.values.length === 0 ? value.filter((filter) => filter.id !== next.id) : upsertFilter(value, next))
    }

    return { closeMenu, emptyAnchorRef, filters, menu, moreRef, openMenu, pillRef, setFilter, value }
  }, [closeMenu, filters, menu, onChange, openMenu, value])

  return (
    <FilterMenuStateContext value={state}>
      <FilterTags />
      <AddFilterMenu />
    </FilterMenuStateContext>
  )
}
FilterRow.displayName = 'FilterRow'

/** Opens a menu with a submenu of values for each filter. */
function AddFilterMenu() {
  const { closeMenu, emptyAnchorRef, filters, menu, moreRef, openMenu, pillRef, value } = useFilterMenuState()
  const [isPicking, setIsPicking] = useState(false)

  const onOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      openMenu('more')
      return
    }
    closeMenu()
    setIsPicking(false)
  }

  const onPicked = () => {
    setIsPicking(true)
  }

  // Lands on whichever of the pill and the plus still shows.
  const restoreFocus: RestoreFocus = ({ defaultTarget }) => (value.length > 0 ? moreRef : pillRef).current ?? defaultTarget

  return (
    <MenuTrigger
      isOpen={menu.isOpen}
      onOpenChange={onOpenChange}
    >
      <AddFilterButton />
      {/* Holds still once people pick, so items stay under the pointer as tags shift. */}
      <Popover
        placement='bottom start'
        restoreFocus={restoreFocus}
        shouldUpdatePosition={!isPicking}
        triggerRef={menu.anchor === 'empty' ? emptyAnchorRef : undefined}
      >
        <Menu
          aria-label='Filters'
          autoFocus={menu.autoFocus}
        >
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

type RestoreFocus = Extract<NonNullable<PopoverProps['restoreFocus']>, (details: never) => unknown>

const addFilterButtonStyles = tv({
  base: [
    'bg-base inline-flex h-(--height-ui-element) shrink-0 cursor-pointer items-center rounded-full border border-transparent px-1.75',
    'text-lo-contrast hover:bg-tint pressed:bg-tint',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
    // transition
    'ease-out-expo transition-[opacity,filter,scale,display] transition-discrete duration-750',
    'entering:starting:scale-50 entering:starting:opacity-0 entering:starting:blur-[1px]',
    'data-hidden:hidden data-hidden:scale-50 data-hidden:opacity-0 data-hidden:blur-[1px]',
    'motion-reduce:transition-none',
  ],
  variants: {
    // A menu opened from the empty pill presses this button too; it shouldn't look it.
    isPressedHidden: {
      true: 'pressed:bg-base',
    },
  },
})

/** A plus button that hides while the empty pill shows. */
function AddFilterButton() {
  const { menu, moreRef, value } = useFilterMenuState()
  const isHidden = value.length === 0
  // Fades in each time it shows again, but not on mount.
  const [hasHidden, setHasHidden] = useState(isHidden)

  if (isHidden && !hasHidden) setHasHidden(true)

  return (
    <RACButton
      aria-label='Add filter'
      className={addFilterButtonStyles({ isPressedHidden: menu.anchor === 'empty' })}
      data-entering={hasHidden || undefined}
      data-hidden={isHidden || undefined}
      // Out of reach while it fades away.
      inert={isHidden}
      ref={moreRef}
    >
      <LucidePlus />
    </RACButton>
  )
}
AddFilterButton.displayName = 'AddFilterButton'

/** Stands in for a filter while the tag shows the empty pill. */
const EMPTY_FILTER: FilterValue = { id: '', values: [] }

interface FilterTagsState {
  entries: FilterEntry[]

  pillCount: number

  /** True when the pill appears beside tags still leaving, so it grows in. */
  pillGrowsIn: boolean

  /** The empty pill's key. The first tag takes it, so the pill becomes that tag. */
  pillKey: string
}

/** A tag for each applied filter, or the empty pill. Animates them in and out. */
function FilterTags() {
  const { value } = useFilterMenuState()
  const [state, setState] = useState<FilterTagsState>(() => ({
    entries: value.map(toSettledEntry),
    pillCount: 0,
    pillGrowsIn: false,
    pillKey: toPillKey(0),
  }))
  const [renderedValue, setRenderedValue] = useState(value)
  const exitingKeys = state.entries.flatMap((entry) => (entry.isExiting ? [entry.key] : [])).join()

  if (renderedValue !== value) {
    setRenderedValue(value)
    setState(reconcileEntries(state, value))
  }

  // Drops exiting tags once they take no space. Each new exit restarts the wait.
  useEffect(() => {
    if (exitingKeys === '') return
    const timeout = setTimeout(() => {
      setState(dropExiting)
    }, EXIT_MS)
    return () => {
      clearTimeout(timeout)
    }
  }, [exitingKeys])

  const hasPill = !state.entries.some((entry) => !entry.isExiting)
  const pill: FilterEntry = { filter: EMPTY_FILTER, growsIn: state.pillGrowsIn, isExiting: false, key: state.pillKey }

  // One array, so the pill and the first tag share a key and an element.
  return [...state.entries, ...(hasPill ? [pill] : [])].map((entry) => (
    <FilterTag
      entry={entry}
      key={entry.key}
    />
  ))
}
FilterTags.displayName = 'FilterTags'

interface FilterEntry {
  filter: FilterValue

  /** Grows in from nothing on mount, rather than mounting in place. */
  growsIn: boolean
  isExiting: boolean
  key: string
}

/** Outlasts every exit transition, so content unmounts once it's gone. */
const EXIT_MS = 1000

/** Lays the content out at its natural width, for `useFitWidth` to measure. */
const contentStyles = tv({ base: 'flex h-full w-max shrink-0 items-center' })

/** Fades content in once its tag has swapped with the empty pill. */
const enterStyles = tv({
  base: [
    // transition
    'ease-out-expo transition-[opacity,filter,scale] duration-750',
    'in-data-swapped:starting:opacity-0 in-data-swapped:starting:blur-[1px]',
    'motion-reduce:transition-none',
  ],
  variants: {
    effect: {
      icon: 'in-data-swapped:starting:scale-50',
      text: '',
    },
  },
})

/** Holds the look a tag left where it stood, and fades it out. */
const leavingStyles = tv({
  base: [
    'pointer-events-none absolute inset-y-0 start-0 flex w-max items-center',
    'opacity-0 blur-[1px]',
    // transition
    'ease-out-expo transition-[opacity,filter] duration-750',
    'starting:opacity-100 starting:blur-[0px]',
    'motion-reduce:transition-none',
  ],
})

const filterTagStyles = tv({
  base: [
    'relative inline-flex h-(--height-ui-element) shrink-0 items-center',
    'border-field rounded-full border',
    // Clips inside the rounded border. Unlike `hidden`, it never scrolls to focus.
    'overflow-clip',
    'text-lo-contrast text-sm font-medium',
    // transition
    'ease-out-expo transition-[width,margin-inline-end,opacity,filter,background-color] duration-500',
    'entering:starting:opacity-0 entering:starting:blur-[1px]',
    'exiting:opacity-0 exiting:blur-[1px]',
    'motion-reduce:transition-none',
  ],
  variants: {
    isEmpty: {
      true: 'bg-base border-dashed',
    },
  },
})

interface FilterTagProps {
  entry: FilterEntry
}

interface TagLook {
  filter: FilterValue

  /** True once the tag has swapped with the empty pill. */
  isSwappedIn: boolean

  /** The look the tag left, fading where it stood. */
  leaving: FilterValue | null
}

/** Shows an applied filter, or the empty pill, as a tag. */
function FilterTag({ entry }: FilterTagProps) {
  const { emptyAnchorRef, filters, pillRef } = useFilterMenuState()
  const { filter, growsIn, isExiting } = entry
  const isEmpty = filter === EMPTY_FILTER
  const tagRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)
  const [look, setLook] = useState<TagLook>({ filter, isSwappedIn: false, leaving: null })
  useFitWidth({ contentRef, growsIn, isCollapsed: isExiting, ref: tagRef })
  const definition = filters.find((candidate) => candidate.id === filter.id)

  if (look.filter !== filter) {
    const isSwap = (look.filter === EMPTY_FILTER) !== isEmpty
    setLook(isSwap ? { filter, isSwappedIn: true, leaving: look.filter } : { ...look, filter })
  }

  // Keeps the menu's anchor on this element after the pill turns into a tag.
  const setTagRef = useCallback(
    (element: HTMLDivElement | null) => {
      tagRef.current = element
      if (isEmpty && element != null) emptyAnchorRef.current = element
    },
    [emptyAnchorRef, isEmpty]
  )

  // Removing the last filter unmounts the focused remove button, so focus the pill.
  useLayoutEffect(() => {
    if (isEmpty && look.isSwappedIn && (document.activeElement == null || document.activeElement === document.body))
      pillRef.current?.focus()
  }, [isEmpty, look.isSwappedIn, pillRef])

  useEffect(() => {
    if (look.leaving == null) return
    const timeout = setTimeout(() => {
      setLook((current) => ({ ...current, leaving: null }))
    }, EXIT_MS)
    return () => {
      clearTimeout(timeout)
    }
  }, [look.leaving])

  if (!isEmpty && definition == null) return null

  return (
    <div
      aria-hidden={isExiting || undefined}
      aria-label={definition == null ? undefined : `${definition.label} filter`}
      className={filterTagStyles({ isEmpty })}
      data-entering={growsIn || undefined}
      data-exiting={isExiting || undefined}
      inert={isExiting}
      ref={setTagRef}
      role={isEmpty ? undefined : 'group'}
    >
      <span
        className={contentStyles()}
        data-swapped={look.isSwappedIn || undefined}
        ref={contentRef}
      >
        <FilterTagContent
          filter={filter}
          pillRef={pillRef}
        />
      </span>
      {look.leaving == null ? null : (
        <span
          aria-hidden
          className={leavingStyles()}
          inert
        >
          <FilterTagContent filter={look.leaving} />
        </span>
      )}
    </div>
  )
}
FilterTag.displayName = 'FilterTag'

interface FilterTagContentProps {
  filter: FilterValue
  pillRef?: RefObject<HTMLButtonElement | null>
}

/** The empty pill's button, or the filter's value and remove buttons. */
function FilterTagContent({ filter, pillRef }: FilterTagContentProps) {
  const { filters } = useFilterMenuState()
  const definition = filters.find((candidate) => candidate.id === filter.id)

  if (filter === EMPTY_FILTER) return <EmptyPillButton ref={pillRef} />
  if (definition == null) return null

  return (
    <>
      <FilterTagValue
        definition={definition}
        filter={filter}
      />
      <FilterTagRemove
        definition={definition}
        filter={filter}
      />
    </>
  )
}
FilterTagContent.displayName = 'FilterTagContent'

const emptyPillButtonStyles = tv({
  base: [
    'inline-flex h-full items-center rounded-full ps-2.5 pe-3',
    'cursor-pointer',
    // Insets the focus ring, which the tag would clip.
    '-outline-offset-2',
    'hover:bg-tint pressed:bg-tint transition-colors',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})

interface EmptyPillButtonProps {
  ref?: RefObject<HTMLButtonElement | null>
}

/** Opens the filter menu while no filter applies. */
function EmptyPillButton({ ref }: EmptyPillButtonProps) {
  const { menu, openMenu } = useFilterMenuState()

  // From the keyboard, focuses the first item, as `MenuTrigger` does.
  const onPress = (event: RACPressEvent) => {
    openMenu('empty', event.pointerType === 'keyboard' || event.pointerType === 'virtual' ? 'first' : true)
  }

  return (
    <RACButton
      aria-expanded={menu.isOpen && menu.anchor === 'empty'}
      aria-haspopup='menu'
      className={emptyPillButtonStyles()}
      onPress={onPress}
      ref={ref}
    >
      <span className={enterStyles({ className: 'flex', effect: 'icon' })}>
        <LucidePlus />
      </span>
      <span className={enterStyles({ className: 'ps-1.5', effect: 'text' })}>Add filter</span>
    </RACButton>
  )
}
EmptyPillButton.displayName = 'EmptyPillButton'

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
        {definition.icon == null ? null : <span className={enterStyles({ className: 'flex', effect: 'icon' })}>{definition.icon}</span>}
        <span className={enterStyles({ effect: 'text' })}>
          <AnimatedText>{describeFilter(definition, filter)}</AnimatedText>
        </span>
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
  const { moreRef, setFilter, value } = useFilterMenuState()

  const onPress = () => {
    // The tag goes inert, so move focus first. The last tag turns into the pill.
    if (value.length > 1) moreRef.current?.focus()
    setFilter({ id: filter.id, values: [] })
  }

  return (
    <RACButton
      aria-label={`Remove ${definition.label} filter`}
      className={filterTagRemoveStyles()}
      onPress={onPress}
    >
      <span className={enterStyles({ className: 'flex', effect: 'icon' })}>
        <LucideX />
      </span>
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

function dropExiting(state: FilterTagsState): FilterTagsState {
  return { ...state, entries: state.entries.filter((entry) => !entry.isExiting) }
}

/**
 * Marks filters gone from `value` as exiting and appends new ones.
 * @remarks The pill hands its key to the first tag, and the last tag hands it back.
 */
function reconcileEntries(state: FilterTagsState, value: FilterValue[]): FilterTagsState {
  const byId = new Map(value.map((filter) => [filter.id, filter]))
  const liveCount = state.entries.filter((entry) => !entry.isExiting).length
  // The last tag turns back into the pill, so it leaves without exiting.
  const turnsIntoPill = value.length === 0 && liveCount === 1
  let { pillCount, pillKey } = state
  let canTakePill = liveCount === 0

  const kept = state.entries.flatMap((entry): FilterEntry[] => {
    const filter = byId.get(entry.filter.id)
    if (filter == null) {
      if (entry.isExiting) return [entry]
      if (!turnsIntoPill) return [{ ...entry, isExiting: true }]
      pillKey = entry.key
      return []
    }
    return [filter === entry.filter && !entry.isExiting ? entry : { ...entry, filter, isExiting: false }]
  })

  const added = value
    .filter((filter) => !state.entries.some((entry) => entry.filter.id === filter.id))
    .map((filter): FilterEntry => {
      if (!canTakePill) return { filter, growsIn: true, isExiting: false, key: filter.id }
      canTakePill = false
      const key = pillKey
      pillCount += 1
      pillKey = toPillKey(pillCount)
      return { filter, growsIn: false, isExiting: false, key }
    })

  return {
    entries: [...kept, ...added],
    pillCount,
    pillGrowsIn: value.length === 0 && !turnsIntoPill && liveCount > 0,
    pillKey,
  }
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

/** Keys the empty pill apart from any filter `id`. */
function toPillKey(count: number) {
  return `filter-menu:pill:${String(count)}`
}

function toSettledEntry(filter: FilterValue): FilterEntry {
  return { filter, growsIn: false, isExiting: false, key: filter.id }
}

/** Replaces the filter with the same `id`, or appends it. */
function upsertFilter(value: FilterValue[], next: FilterValue) {
  const isApplied = value.some((filter) => filter.id === next.id)
  return isApplied ? value.map((filter) => (filter.id === next.id ? next : filter)) : [...value, next]
}

function useFilterMenuState() {
  const state = useContext(FilterMenuStateContext)
  if (state == null) throw new Error('Filter components must be inside a FilterMenu.')
  return state
}
