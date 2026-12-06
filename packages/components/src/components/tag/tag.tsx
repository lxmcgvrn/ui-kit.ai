import type { HTMLProps, ReactNode, Ref } from 'react'
import type {
  ButtonProps as RACButtonProps,
  LinkProps as RACLinkProps,
  TagGroupProps as RACTagGroupProps,
  TagListProps as RACTagListProps,
  TagProps as RACTagProps,
} from 'react-aria-components'

import { LucideX } from 'lucide-react'
import {
  composeRenderProps,
  Button as RACButton,
  Link as RACLink,
  Tag as RACTag,
  TagGroup as RACTagGroup,
  TagList as RACTagList,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { Intent } from '../lib/types/intent'

import { AnimatedCollection, renderAnimatedItem } from '../lib/animated-collection'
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

const tagListStyles = 'relative flex flex-wrap items-center gap-1.5 data-empty:text-lo-contrast data-empty:text-sm'

/**
 * Holds the tags inside a {@link TagGroup}, wrapping them onto new lines.
 * @remarks Tags fade in as they arrive, and the rest close up as one leaves.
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

/** One tag within a {@link TagList}; grows a remove button alongside `onRemove`. */
export function TagGroupItem({ children, className, intent, slotLeft, ...props }: TagGroupItemProps) {
  const textValue = props.textValue ?? (typeof children === 'string' ? children : undefined)

  return (
    <RACTag
      {...props}
      className={composeRenderProps(className, (className) => tagStyles({ className: twMerge(intent, className) }))}
      render={renderAnimatedItem}
      textValue={textValue}
    >
      {composeRenderProps(children, (children, { allowsRemoving }) => (
        <span className={tagContentStyles()}>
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
      ))}
    </RACTag>
  )
}
TagGroupItem.displayName = 'TagGroupItem'
