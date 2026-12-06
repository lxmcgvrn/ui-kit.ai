import type { ComponentProps, Ref } from 'react'
import type {
  ButtonProps as RACButtonProps,
  LinkProps as RACLinkProps,
  TagGroupProps as RACTagGroupProps,
  TagListProps as RACTagListProps,
  TagProps as RACTagProps,
} from 'react-aria-components'

import { LucideX } from 'lucide-react'
import { Children, createContext, useContext } from 'react'
import {
  composeRenderProps,
  Button as RACButton,
  Link as RACLink,
  Tag as RACTag,
  TagGroup as RACTagGroup,
  TagList as RACTagList,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { Intent } from '../lib/types/intent'

import { AnimatedCollection } from '../lib/animated-collection'
import { enterExitStyles } from '../lib/styles/transition'
import { renderSlot, Slot, type SlotNode } from '../lib/types/slotted-node'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

/** Tints on hover and press, on the item itself or on a tag's button or link. */
const tintOnHoverStyles = [
  'text-lo-contrast',
  'data-hovered:bg-tint data-hovered:cursor-pointer',
  'pressed:bg-tint',
  '[&:has([data-tag-action][data-hovered])]:bg-tint',
  '[&:has([data-tag-action][data-pressed])]:bg-tint',
]

/** No fill until hovered. */
const outlinedStyles = [
  tintOnHoverStyles,
  'border-field data-hovered:border-field-hover',
  '[&:has([data-tag-action][data-hovered])]:border-field-hover',
]

/** The pill, shared by a `Tag` and a `TagGroupItem`. */
const tagStyles = tv({
  base: [
    'inline-flex h-6 shrink-0 items-center',
    'rounded-full border',
    'text-sm font-medium',
    // Clips a button or link to the pill. Unlike `hidden`, it never scrolls.
    'overflow-clip',
    // selected
    'selected:surface-primary',
    // disabled
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
    ...enterExitStyles,
  ],
  defaultVariants: {
    variant: 'outlined',
  },
  variants: {
    variant: {
      dashed: [outlinedStyles, 'border-dashed'],
      filled: 'surface-primary',
      outlined: [outlinedStyles, 'border-solid'],
      // Keeps a clear border, so it sizes like the others.
      tinted: [tintOnHoverStyles, 'bg-tint/80 border-transparent'],
    },
  },
})

/** Pads the label and icons, or makes way for a button or link that pads itself. */
const tagContentStyles = tv({
  base: [
    'flex h-full items-center gap-1.5',
    'px-3',
    '[&:has(>[data-slot=slot-left])]:ps-1.5',
    '[&:has(>[data-slot=slot-right])]:pe-1.5',
    '[&:has(>[data-tag-action])]:gap-0 [&:has(>[data-tag-action])]:px-0',
    // Keeps a close button as far from the end as from the top and bottom.
    '[&:has(>[data-tag-close])]:pe-1',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-3.5',
  ],
})

/** Fills the tag. The tag shows its hover and press, and its focus ring. */
const tagActionStyles = tv({
  base: [
    'flex h-full flex-1 items-center gap-1.5',
    'px-3',
    '[&:has(>[data-slot=slot-left])]:ps-1.5',
    '[&:has(>[data-slot=slot-right])]:pe-1.5',
    // Leaves a gap before a close button.
    'not-last:pe-1.5',
    'cursor-pointer disabled:cursor-not-allowed',
  ],
  variants: {
    // Squares the tag off at its height, as `Button`'s `isIcon` does.
    isIcon: {
      true: 'gap-0 px-1 [&:has(>[data-slot=slot-left])]:ps-1',
    },
  },
})

const tagCloseStyles = tv({
  base: [
    'flex size-3.5 shrink-0 items-center justify-center',
    'rounded-full',
    'cursor-pointer opacity-60',
    'transition-opacity hover:opacity-100',
    // Rings the button's own edge, which the tag would clip beyond.
    'outline-offset-0',
  ],
})

interface TagState {
  /** The group has `onRemove`, so a close button shows. */
  allowsRemoving: boolean

  /** Inside a `TagGroupItem`, which removes through its group. */
  isGroupItem: boolean
}

const TagContext = createContext<null | TagState>(null)
TagContext.displayName = 'TagContext'

const PLAIN_TAG: TagState = { allowsRemoving: false, isGroupItem: false }

const GROUP_ITEM: TagState = { allowsRemoving: false, isGroupItem: true }

const REMOVABLE_GROUP_ITEM: TagState = { allowsRemoving: true, isGroupItem: true }

export interface TagProps extends ComponentProps<'div'> {
  /** Convey semantic meaning with color. */
  intent?: Intent

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode

  /** An outline, a dashed outline, a fill, or a soft tint. */
  variant?: 'dashed' | 'filled' | 'outlined' | 'tinted'
}

/**
 * Holds a label, or a {@link TagButton} or {@link TagLink} and a close button.
 * @remarks A plain `div`. With two controls, give it `role="group"` and `aria-label`.
 */
export function Tag({ children, className, intent, slotLeft, slotRight, variant, ...props }: TagProps) {
  return (
    <div
      {...props}
      className={tagStyles({ className: twMerge(intent, className), variant })}
      // The focus-ring rules in index.css key off this marker.
      data-tag
    >
      <TagContext value={PLAIN_TAG}>
        <div className={tagContentStyles()}>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </div>
      </TagContext>
    </div>
  )
}
Tag.displayName = 'Tag'

export interface TagButtonProps extends RACButtonProps {
  /** Squares the tag off for an icon. Pass `aria-label` when there is no text. */
  isIcon?: boolean

  ref?: Ref<HTMLButtonElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode
}

/** Fills a {@link Tag}, and performs an action when pressed. */
export function TagButton({ children, className, isIcon, slotLeft, slotRight, ...props }: TagButtonProps) {
  if (useTagState('TagButton').isGroupItem) throw new Error('A TagGroupItem takes `onAction`, not a TagButton.')

  return (
    <RACButton
      {...props}
      className={composeRenderProps(className, (className) => tagActionStyles({ className, isIcon }))}
      data-tag-action
    >
      {composeRenderProps(children, (children) => (
        <>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </>
      ))}
    </RACButton>
  )
}
TagButton.displayName = 'TagButton'

export interface TagLinkProps extends RACLinkProps {
  ref?: Ref<HTMLAnchorElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode
}

/** Fills a {@link Tag}, and navigates somewhere when pressed. */
export function TagLink({ children, className, slotLeft, slotRight, ...props }: TagLinkProps) {
  if (useTagState('TagLink').isGroupItem) throw new Error('A TagGroupItem takes `href`, not a TagLink.')

  return (
    <RACLink
      {...props}
      className={composeRenderProps(className, (className) => tagActionStyles({ className }))}
      data-tag-action
    >
      {composeRenderProps(children, (children) => (
        <>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </>
      ))}
    </RACLink>
  )
}
TagLink.displayName = 'TagLink'

const REMOVE_LABEL = 'Remove'

export interface TagCloseButtonProps extends Omit<RACButtonProps, 'children' | 'slot'> {
  ref?: Ref<HTMLButtonElement>
}

/**
 * Removes its tag. In a {@link TagGroupItem}, it calls the group's `onRemove`.
 * @remarks Labelled "Remove", and its tooltip shows the label. The tag says what goes.
 */
export function TagCloseButton({ 'aria-label': label, className, ...props }: TagCloseButtonProps) {
  const { allowsRemoving, isGroupItem } = useTagState('TagCloseButton')
  if (isGroupItem && !allowsRemoving) return null

  // In a group, React Aria labels the button "Remove" and the tag's text.
  return (
    <TooltipTrigger delay={0}>
      <RACButton
        {...props}
        aria-label={isGroupItem ? label : (label ?? REMOVE_LABEL)}
        className={composeRenderProps(className, (className) => tagCloseStyles({ className }))}
        data-tag-close
        slot={isGroupItem ? 'remove' : undefined}
      >
        <LucideX aria-hidden />
      </RACButton>

      <Tooltip placement='top'>{label ?? REMOVE_LABEL}</Tooltip>
    </TooltipTrigger>
  )
}
TagCloseButton.displayName = 'TagCloseButton'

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

const tagListStyles = 'flex flex-wrap items-center gap-1.5 data-empty:text-lo-contrast data-empty:text-sm'

/**
 * Holds the tags inside a {@link TagGroup}, wrapping them onto new lines.
 * @remarks Tags fade in as they arrive, and fade out as they leave.
 */
export function TagList<T extends object>({ className, ...props }: TagListProps<T>) {
  return (
    <AnimatedCollection>
      <RACTagList
        {...props}
        className={composeRenderProps(className, (className) => twMerge(tagListStyles, className))}
      />
    </AnimatedCollection>
  )
}
TagList.displayName = 'TagList'

export interface TagGroupItemProps extends RACTagProps {
  /** Convey semantic meaning with color. */
  intent?: Intent

  ref?: Ref<HTMLDivElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode
}

/**
 * One tag in a {@link TagList}. A {@link TagCloseButton} lets people remove it.
 * @remarks The close button shows while the group has `onRemove`.
 */
export function TagGroupItem({ children, className, intent, slotLeft, ...props }: TagGroupItemProps) {
  const textValue = props.textValue ?? getTextValue(children)

  return (
    <RACTag
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className: twMerge(intent, className) }))}
      textValue={textValue}
    >
      {composeRenderProps(children, (children, { allowsRemoving }) => (
        <TagContext value={allowsRemoving ? REMOVABLE_GROUP_ITEM : GROUP_ITEM}>
          <div className={tagContentStyles()}>
            {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
            {children}
          </div>
        </TagContext>
      ))}
    </RACTag>
  )
}
TagGroupItem.displayName = 'TagGroupItem'

/** The text among `children`, which names the tag to assistive tech. */
function getTextValue(children: TagGroupItemProps['children']) {
  if (typeof children === 'function') return undefined
  const text = Children.toArray(children).filter(isString).join('')
  return text === '' ? undefined : text
}

function isString(child: unknown) {
  return typeof child === 'string'
}

function useTagState(name: string) {
  const state = useContext(TagContext)
  if (state == null) throw new Error(`${name} must be inside a Tag or TagGroupItem.`)
  return state
}
