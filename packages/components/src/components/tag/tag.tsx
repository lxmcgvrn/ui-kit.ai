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

import { AnimatedCollection } from '../../lib/animated-collection'
import { type Intent, intentClass } from '../../lib/types/intent'
import { renderSlot, Slot, type SlotNode } from '../../lib/types/slotted-node'
import { enterExitStyles } from '../../styles/transition'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

/* -------------------------------------------------------------------------------------------------
 * Tag
 * -----------------------------------------------------------------------------------------------*/

export interface TagProps extends ComponentProps<'div'> {
  /** Colors the icons in its slots. The pill stays neutral. */
  intent?: Intent

  /** Dashed and clear, for a tag that holds no value yet, such as an idle filter. */
  isEmpty?: boolean

  /** `sm` for table cells, `md` by default, `lg` to sit beside a `Button`. */
  size?: 'lg' | 'md' | 'sm'

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode
}

/**
 * Holds a label, or a {@link TagButton} or {@link TagLink} and a close button.
 * @remarks A plain `div`. With two controls, give it `role="group"` and `aria-label`.
 */
export function Tag({ children, className, intent, isEmpty, size, slotLeft, slotRight, ...props }: TagProps) {
  return (
    <div
      {...props}
      className={tagStyles({ className, isEmpty, size })}
      // The focus-ring rules in index.css key off this marker.
      data-tag
    >
      <TagContext value='tag'>
        <div className={tagContentStyles({ className: intentClass(intent) })}>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </div>
      </TagContext>
    </div>
  )
}
Tag.displayName = 'Tag'

/** The pill, shared by a `Tag` and a `TagGroupItem`. Neutral, whatever its intent. */
const tagStyles = tv({
  base: [
    'inline-flex shrink-0 items-center rounded-full border border-transparent',
    'text-hi-contrast bg-tint font-normal',
    // Clips a button or link to the pill. Unlike `hidden`, it never scrolls.
    'overflow-clip',
    // hover and press
    'data-hovered:bg-tint-hover has-[[data-hovered]]:bg-tint-hover data-hovered:cursor-pointer',
    'pressed:bg-tint-hover has-[[data-pressed]]:bg-tint-hover',
    // A hovered row matches a tag's fill, so a tag in it steps up to stay apart.
    '[[role=row]:hover_&]:bg-tint-hover',
    // selected
    'selected:solid',
    // disabled
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
    ...enterExitStyles,
  ],
  defaultVariants: {
    size: 'md',
  },
  variants: {
    isEmpty: {
      true: [
        'border-field-hover border-dashed bg-transparent',
        'data-hovered:bg-tint has-[[data-hovered]]:bg-tint [[role=row]:hover_&]:bg-transparent',
      ],
    },
    // Its parts read these, so an icon sits as far in from the side as the top.
    size: {
      // Matches a `Button`'s height.
      lg: 'h-(--height-ui-element) text-sm [--tag-gap:--spacing(1.5)] [--tag-icon:--spacing(4)] [--tag-inset:--spacing(2)] [--tag-padding:--spacing(3)]',
      md: 'h-6 text-xs [--tag-gap:--spacing(1)] [--tag-icon:--spacing(3)] [--tag-inset:--spacing(1.5)] [--tag-padding:--spacing(2)]',
      sm: 'h-5 text-xs [--tag-gap:--spacing(1)] [--tag-icon:--spacing(3)] [--tag-inset:--spacing(1)] [--tag-padding:--spacing(1.5)]',
    },
  },
})

/** Pads the label and icons, or makes way for a button or link that pads itself. */
const tagContentStyles = tv({
  base: [
    'flex h-full items-center gap-(--tag-gap)',
    'px-(--tag-padding)',
    '[&:has(>[data-slot=slot-left])]:ps-(--tag-inset)',
    '[&:has(>[data-slot=slot-right])]:pe-(--tag-inset)',
    '[&:has(>[data-tag-action])]:gap-0 [&:has(>[data-tag-action])]:px-0',
    // Keeps a close button as far from the end as from the top and bottom.
    '[&:has(>[data-tag-close])]:pe-(--tag-inset)',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-(--tag-icon)',
    // The intent class sits here, so it colors the icons and leaves the pill neutral.
    '[:where(&)_[data-slot]]:text-lo-contrast',
  ],
})

/** What holds a tag part: a plain tag, or a group item that may remove. */
const TagContext = createContext<'group-item' | 'removable-group-item' | 'tag' | null>(null)
TagContext.displayName = 'TagContext'

/* -------------------------------------------------------------------------------------------------
 * Tag button
 * -----------------------------------------------------------------------------------------------*/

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
  if (useTagContext('TagButton') !== 'tag') throw new Error('A TagGroupItem takes `onAction`, not a TagButton.')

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

/** Fills the tag. The tag tints, and shows the focus ring. */
const tagActionStyles = tv({
  base: [
    'flex h-full flex-1 items-center gap-(--tag-gap)',
    'px-(--tag-padding)',
    '[&:has(>[data-slot=slot-left])]:ps-(--tag-inset)',
    '[&:has(>[data-slot=slot-right])]:pe-(--tag-inset)',
    // Leaves a gap before a close button.
    'not-last:pe-1',
    'cursor-pointer disabled:cursor-not-allowed',
  ],
  variants: {
    // Squares the tag off at its height, as `Button`'s `isIcon` does.
    isIcon: {
      true: 'gap-0 px-(--tag-inset) [&:has(>[data-slot=slot-left])]:ps-(--tag-inset)',
    },
  },
})

function useTagContext(name: string) {
  const context = useContext(TagContext)
  if (context == null) throw new Error(`${name} must be inside a Tag or TagGroupItem.`)
  return context
}

/* -------------------------------------------------------------------------------------------------
 * Tag link
 * -----------------------------------------------------------------------------------------------*/

export interface TagLinkProps extends RACLinkProps {
  ref?: Ref<HTMLAnchorElement>

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode
}

/** Fills a {@link Tag}, and navigates somewhere when pressed. */
export function TagLink({ children, className, slotLeft, slotRight, ...props }: TagLinkProps) {
  if (useTagContext('TagLink') !== 'tag') throw new Error('A TagGroupItem takes `href`, not a TagLink.')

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

/* -------------------------------------------------------------------------------------------------
 * Tag close button
 * -----------------------------------------------------------------------------------------------*/

export interface TagCloseButtonProps extends Omit<RACButtonProps, 'children' | 'slot'> {
  ref?: Ref<HTMLButtonElement>
}

/**
 * Removes its tag. In a {@link TagGroupItem}, it calls the group's `onRemove`.
 * @remarks Labelled "Remove", and its tooltip shows the label. The tag says what goes.
 */
export function TagCloseButton({ 'aria-label': label, className, ...props }: TagCloseButtonProps) {
  const context = useTagContext('TagCloseButton')
  if (context === 'group-item') return null

  const isGroupItem = context === 'removable-group-item'
  const tooltip = label ?? 'Remove'

  // In a group, React Aria labels the button "Remove" and the tag's text.
  return (
    <TooltipTrigger delay={0}>
      <RACButton
        {...props}
        aria-label={isGroupItem ? label : tooltip}
        className={composeRenderProps(className, (className) => tagCloseStyles({ className }))}
        data-tag-close
        slot={isGroupItem ? 'remove' : undefined}
      >
        <LucideX aria-hidden />
      </RACButton>

      <Tooltip placement='top'>{tooltip}</Tooltip>
    </TooltipTrigger>
  )
}
TagCloseButton.displayName = 'TagCloseButton'

const tagCloseStyles = tv({
  base: [
    'flex size-(--tag-icon) shrink-0 items-center justify-center rounded-full',
    'cursor-pointer opacity-60 transition-opacity hover:opacity-100',
    // Rings the button's own edge, which the tag would clip beyond.
    'outline-offset-0',
  ],
})

/* -------------------------------------------------------------------------------------------------
 * Tag group
 * -----------------------------------------------------------------------------------------------*/

export interface TagGroupProps extends RACTagGroupProps {}

/** A focusable list of tags, with keyboard navigation, selection, and removal. */
export function TagGroup({ className, ...props }: TagGroupProps) {
  return (
    <RACTagGroup
      {...props}
      className={twMerge('flex flex-col gap-1.5', className)}
    />
  )
}
TagGroup.displayName = 'TagGroup'

/* -------------------------------------------------------------------------------------------------
 * Tag list
 * -----------------------------------------------------------------------------------------------*/

export interface TagListProps<T extends object = object> extends RACTagListProps<T> {
  ref?: Ref<HTMLDivElement>
}

/**
 * Holds the tags inside a {@link TagGroup}, wrapping them onto new lines.
 * @remarks Tags fade in as they arrive, and fade out as they leave.
 */
export function TagList<T extends object>({ className, ...props }: TagListProps<T>) {
  return (
    <AnimatedCollection>
      <RACTagList
        {...props}
        className={composeRenderProps(className, (className) =>
          twMerge('data-empty:text-lo-contrast flex flex-wrap items-center gap-1.5 data-empty:text-sm', className)
        )}
      />
    </AnimatedCollection>
  )
}
TagList.displayName = 'TagList'

/* -------------------------------------------------------------------------------------------------
 * Tag group item
 * -----------------------------------------------------------------------------------------------*/

export interface TagGroupItemProps extends RACTagProps {
  /** Colors the icon in its slot. The pill stays neutral. */
  intent?: Intent

  ref?: Ref<HTMLDivElement>

  /** `sm` for table cells, `md` by default, `lg` to sit beside a `Button`. */
  size?: TagProps['size']

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode
}

/**
 * One tag in a {@link TagList}. A {@link TagCloseButton} lets people remove it.
 * @remarks The close button shows while the group has `onRemove`.
 */
export function TagGroupItem({ children, className, intent, size, slotLeft, ...props }: TagGroupItemProps) {
  const textValue = props.textValue ?? getTextValue(children)

  return (
    <RACTag
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className, size }))}
      textValue={textValue}
    >
      {composeRenderProps(children, (children, { allowsRemoving }) => (
        <TagContext value={allowsRemoving ? 'removable-group-item' : 'group-item'}>
          <div className={tagContentStyles({ className: intentClass(intent) })}>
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
  const text = Children.toArray(children)
    .filter((child) => typeof child === 'string')
    .join('')
  return text === '' ? undefined : text
}
