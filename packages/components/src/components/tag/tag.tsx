import type { HTMLProps, ReactNode, Ref, RefObject } from 'react'
import type {
  ButtonProps as RACButtonProps,
  Key as RACKey,
  LinkProps as RACLinkProps,
  TagGroupProps as RACTagGroupProps,
  TagListProps as RACTagListProps,
  TagProps as RACTagProps,
} from 'react-aria-components'

import { LucideX } from 'lucide-react'
import { createContext, useContext, useLayoutEffect, useMemo, useRef } from 'react'
import {
  composeRenderProps,
  Button as RACButton,
  Link as RACLink,
  ListStateContext as RACListStateContext,
  Tag as RACTag,
  TagGroup as RACTagGroup,
  TagList as RACTagList,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { ExitingItem } from '../lib/hooks/use-exiting-items'
import type { Intent } from '../lib/types/intent'

import { useExitingItems } from '../lib/hooks/use-exiting-items'
import { useFitWidth } from '../lib/hooks/use-fit-width'
import { tagContentStyles, tagRemoveStyles, tagStyles } from '../lib/styles/tag'
import { renderSlot, Slot, type SlotNode } from '../lib/types/slotted-node'

export interface TagProps extends HTMLProps<HTMLDivElement>, TagCommonProps {
  ref?: Ref<HTMLDivElement>
}

interface TagCommonProps {
  /** Convey semantic meaning with color. */
  intent?: Intent

  /** Adds an optional dashed border to the tag. */
  isDashed?: boolean

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode

  /** The visual appearance of the tag. */
  variant?: 'default' | 'solid'
}

/** Displays a short snippet of information. */
export function Tag({ children, className, intent, isDashed, ref, slotLeft, slotRight, variant, ...props }: TagProps) {
  return (
    <div
      {...props}
      className={tagStyles({ className: twMerge(intent, className), isDashed, variant })}
      ref={ref}
    >
      <TagContent
        slotLeft={slotLeft}
        slotRight={slotRight}
      >
        {children}
      </TagContent>
    </div>
  )
}
Tag.displayName = 'Tag'

export interface TagButtonProps extends RACButtonProps, TagCommonProps {
  /** Squares the tag off for an icon. Pass `aria-label` when there is no text. */
  isIcon?: boolean

  ref?: Ref<HTMLButtonElement>
}

/** A tag that performs an action when pressed. */
export function TagButton({ children, className, intent, isDashed, isIcon, slotLeft, slotRight, variant, ...props }: TagButtonProps) {
  return (
    <RACButton
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className: twMerge(intent, className), isDashed, variant }))}
    >
      {composeRenderProps(children, (children) => (
        <TagContent
          isIcon={isIcon}
          slotLeft={slotLeft}
          slotRight={slotRight}
        >
          {children}
        </TagContent>
      ))}
    </RACButton>
  )
}
TagButton.displayName = 'TagButton'

export interface TagLinkProps extends RACLinkProps, TagCommonProps {
  ref?: Ref<HTMLAnchorElement>
}

/** A tag that navigates somewhere. */
export function TagLink({ children, className, intent, isDashed, slotLeft, slotRight, variant, ...props }: TagLinkProps) {
  return (
    <RACLink
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className: twMerge(intent, className), isDashed, variant }))}
    >
      {composeRenderProps(children, (children) => (
        <TagContent
          slotLeft={slotLeft}
          slotRight={slotRight}
        >
          {children}
        </TagContent>
      ))}
    </RACLink>
  )
}
TagLink.displayName = 'TagLink'

interface TagContentProps extends Pick<TagCommonProps, 'slotLeft' | 'slotRight'> {
  children: ReactNode
  isIcon?: boolean
}

function TagContent({ children, isIcon, slotLeft, slotRight }: TagContentProps) {
  return (
    <span className={tagContentStyles({ isIcon })}>
      {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
      {children}
      {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
    </span>
  )
}
TagContent.displayName = 'TagContent'

export interface TagGroupProps extends RACTagGroupProps {}

/** A focusable list of tags, with keyboard navigation, selection, and removal. */
export function TagGroup({ children, className, ...props }: TagGroupProps) {
  return (
    <RACTagGroup
      {...props}
      className={twMerge('flex flex-col gap-1.5', className)}
    >
      {children}
    </RACTagGroup>
  )
}
TagGroup.displayName = 'TagGroup'

export interface TagListProps<T extends object = object> extends RACTagListProps<T> {
  ref?: Ref<HTMLDivElement>
}

/** The `items` entries that are still on screen, by `id`. */
const TagEntriesContext = createContext<null | ReadonlyMap<RACKey, ExitingItem<unknown>>>(null)
TagEntriesContext.displayName = 'TagEntriesContext'

/**
 * Holds the tags inside a {@link TagGroup}, wrapping them onto new lines.
 * @remarks Tags in `items` grow in as they arrive, and shrink away as they leave.
 */
export function TagList<T extends object>(props: TagListProps<T>) {
  // `TagGroup` renders its children twice: to build the collection, then to show it.
  const state = useContext(RACListStateContext)
  return state == null ? <TagListCollection {...props} /> : <TagListView {...props} />
}
TagList.displayName = 'TagList'

const NO_ITEMS: never[] = []

/** Keeps leaving items in the collection until their exit transition ends. */
function TagListCollection<T extends object>({ items, ...props }: TagListProps<T>) {
  const entries = useExitingItems<T>(items ?? NO_ITEMS, getItemId)
  const entriesById = useMemo(() => new Map(entries.map((entry) => [entry.id, entry])), [entries])
  const entryItems = useMemo(() => entries.map(toItem), [entries])

  return (
    <TagEntriesContext value={entriesById}>
      <RACTagList
        {...props}
        items={items == null ? undefined : entryItems}
      />
    </TagEntriesContext>
  )
}
TagListCollection.displayName = 'TagListCollection'

const tagListStyles = 'flex flex-wrap items-center gap-1.5 data-empty:text-lo-contrast data-empty:text-sm'

function TagListView<T extends object>({ className, ref, ...props }: TagListProps<T>) {
  const state = useContext(RACListStateContext)
  const listRef = useRef<HTMLDivElement>(null)
  const mergedRef = useMemo(() => mergeRefs(listRef, ref), [ref])

  // A leaving tag goes inert, which drops its focus to the body, so pass focus on.
  const focusedKey = state?.selectionManager.focusedKey
  useLayoutEffect(() => {
    const list = listRef.current
    const active = document.activeElement
    if (list == null || focusedKey == null || (active !== document.body && !list.contains(active))) return
    const row = list.querySelector(`[data-key="${CSS.escape(String(focusedKey))}"]`)
    if (row?.hasAttribute('data-exiting') === true) focusNeighbour(row, list)
  }, [focusedKey, state?.collection])

  return (
    <RACTagList
      {...props}
      className={composeRenderProps(className, (className) => twMerge(tagListStyles, className))}
      ref={mergedRef}
    />
  )
}
TagListView.displayName = 'TagListView'

export interface TagGroupItemProps extends RACTagProps {
  /** Convey semantic meaning with color. */
  intent?: Intent

  ref?: Ref<HTMLDivElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode
}

/** One tag within a {@link TagList}; grows a remove button alongside `onRemove`. */
export function TagGroupItem({ children, className, intent, ref, slotLeft, ...props }: TagGroupItemProps) {
  const entries = useContext(TagEntriesContext)
  const entry = props.id == null ? undefined : entries?.get(props.id)
  const growsIn = entry?.growsIn === true
  const isExiting = entry?.isExiting === true
  const tagRef = useRef<HTMLDivElement>(null)
  const mergedRef = useMemo(() => mergeRefs(tagRef, ref), [ref])
  const textValue = props.textValue ?? (typeof children === 'string' ? children : undefined)

  return (
    <RACTag
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className: twMerge(intent, className) }))}
      data-entering={growsIn || undefined}
      data-exiting={isExiting || undefined}
      inert={isExiting || undefined}
      isDisabled={isExiting || props.isDisabled}
      ref={mergedRef}
      textValue={textValue}
    >
      {composeRenderProps(children, (children, { allowsRemoving }) => (
        <TagGroupItemContent
          allowsRemoving={allowsRemoving}
          growsIn={growsIn}
          isExiting={isExiting}
          slotLeft={slotLeft}
          tagRef={tagRef}
        >
          {children}
        </TagGroupItemContent>
      ))}
    </RACTag>
  )
}
TagGroupItem.displayName = 'TagGroupItem'

interface TagGroupItemContentProps {
  allowsRemoving: boolean
  children: ReactNode
  growsIn: boolean
  isExiting: boolean
  slotLeft?: SlotNode
  tagRef: RefObject<HTMLDivElement | null>
}

/** Renders where the tag does, so `useFitWidth` measures real elements. */
function TagGroupItemContent({ allowsRemoving, children, growsIn, isExiting, slotLeft, tagRef }: TagGroupItemContentProps) {
  const contentRef = useRef<HTMLSpanElement>(null)
  useFitWidth({ contentRef, growsIn, isCollapsed: isExiting, ref: tagRef })

  return (
    <span
      className={tagContentStyles()}
      ref={contentRef}
    >
      {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
      {children}
      {allowsRemoving ? (
        <RACButton
          className={tagRemoveStyles()}
          data-slot={Slot.RIGHT}
          slot='remove'
        >
          <LucideX aria-hidden />
        </RACButton>
      ) : null}
    </span>
  )
}
TagGroupItemContent.displayName = 'TagGroupItemContent'

function findStayingTag(row: Element, direction: 'nextElementSibling' | 'previousElementSibling') {
  let sibling = row[direction]
  while (sibling?.hasAttribute('data-disabled') === true) sibling = sibling[direction]
  return sibling instanceof HTMLElement ? sibling : null
}

/** Focuses the nearest tag that stays, or the list once none do. */
function focusNeighbour(row: Element, list: HTMLElement) {
  const neighbour = findStayingTag(row, 'nextElementSibling') ?? findStayingTag(row, 'previousElementSibling')
  ;(neighbour ?? list).focus()
}

function getItemId(item: object): RACKey {
  const { id, key } = item as { id?: RACKey; key?: RACKey }
  const itemId = id ?? key
  if (itemId == null) throw new Error('Each item in a TagList needs an `id`.')
  return itemId
}

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (element: null | T) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(element)
      else if (ref != null) ref.current = element
    }
  }
}

function toItem<T>(entry: ExitingItem<T>) {
  return entry.item
}
