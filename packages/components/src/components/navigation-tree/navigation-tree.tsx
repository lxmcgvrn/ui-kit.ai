'use client'

import type { ComponentProps, ForwardedRef, ReactNode } from 'react'
import type {
    NavigationTreeHeaderProps as RACNavigationTreeHeaderProps,
    NavigationTreeItemProps as RACNavigationTreeItemProps,
    NavigationTreeProps as RACNavigationTreeProps,
    NavigationTreeSectionProps as RACNavigationTreeSectionProps,
} from 'react-aria-components'

import { IconChevronRight } from '@tabler/icons-react'
import {
    Button as RACButton,
    Link as RACLink,
    NavigationTree as RACNavigationTree,
    NavigationTreeHeader as RACNavigationTreeHeader,
    NavigationTreeItem as RACNavigationTreeItem,
    NavigationTreeItemContent as RACNavigationTreeItemContent,
    NavigationTreeSection as RACNavigationTreeSection,
} from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import {
    collectionHeaderStyles,
    collectionItemContentStyles,
    collectionItemStyles,
    collectionStyles,
} from '../../styles/collection'

/* -----------------------------------------------------------------------------
 * NavigationTree
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeProps<T extends object> extends RACNavigationTreeProps<T> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode NavigationTree} is a sidebar's list of links, in sections or nested, with the current page marked.
 *
 * @see https://react-aria.adobe.com/NavigationTree
 */
export function NavigationTree<T extends object>(props: NavigationTreeProps<T>) {
    return (
        <RACNavigationTree
            {...props}
            className={(renderProps) =>
                twMerge(
                    collectionStyles(),
                    'w-full',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
NavigationTree.displayName = 'NavigationTree'

/* -----------------------------------------------------------------------------
 * NavigationTreeSection
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeSectionProps<
    T extends object,
> extends RACNavigationTreeSectionProps<T> {
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode NavigationTreeSection} is a group of items that never folds, labeled by its {@linkcode NavigationTreeHeader}.
 */
export function NavigationTreeSection<T extends object>(props: NavigationTreeSectionProps<T>) {
    return (
        <RACNavigationTreeSection
            {...props}
            className={twMerge('not-first:mt-4', props.className)}
        />
    )
}
NavigationTreeSection.displayName = 'NavigationTreeSection'

/* -----------------------------------------------------------------------------
 * NavigationTreeHeader
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeHeaderProps extends RACNavigationTreeHeaderProps {
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode NavigationTreeHeader} is the heading of a {@linkcode NavigationTreeSection}.
 */
export function NavigationTreeHeader(props: NavigationTreeHeaderProps) {
    return (
        <RACNavigationTreeHeader
            {...props}
            className={twMerge(collectionHeaderStyles(), props.className)}
        />
    )
}
NavigationTreeHeader.displayName = 'NavigationTreeHeader'

/* -----------------------------------------------------------------------------
 * NavigationTreeItem
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemProps<T extends object> extends RACNavigationTreeItemProps<T> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode NavigationTreeItem} is a row of a {@linkcode NavigationTree}, which folds when it has items in it.
 */
export function NavigationTreeItem<T extends object>(props: NavigationTreeItemProps<T>) {
    return (
        <RACNavigationTreeItem
            {...props}
            className={(renderProps) =>
                twMerge(
                    collectionItemStyles(),
                    'group/navigation-tree-item',
                    'flex items-center gap-1.5',
                    // indents each level by an icon and its gap
                    'pl-[calc((var(--tree-item-level)-1)*(--spacing(5)))]',
                    // the folded item that hides the current page
                    'data-current-ancestor:not-expanded:font-medium',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
NavigationTreeItem.displayName = 'NavigationTreeItem'

/* -----------------------------------------------------------------------------
 * NavigationTreeItemContent
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemContentProps {
    /**
     * The row's {@linkcode NavigationTreeItemLink}, and any buttons beside it.
     */
    children: ReactNode
}

/**
 * {@linkcode NavigationTreeItemContent} is what a {@linkcode NavigationTreeItem} shows in its row, with a chevron if it folds.
 */
export function NavigationTreeItemContent({ children }: NavigationTreeItemContentProps) {
    return (
        <RACNavigationTreeItemContent>
            {({ hasChildItems }) => (
                <>
                    {children}
                    {hasChildItems ? (
                        <RACButton
                            className='svg-lh text-placeholder focus-ring mr-2 rounded-sm'
                            slot='chevron'
                        >
                            <IconChevronRight
                                aria-hidden
                                className='group-expanded/navigation-tree-item:rotate-90 transition-transform ease-out'
                            />
                        </RACButton>
                    ) : null}
                </>
            )}
        </RACNavigationTreeItemContent>
    )
}
NavigationTreeItemContent.displayName = 'NavigationTreeItemContent'

/* -----------------------------------------------------------------------------
 * NavigationTreeItemLink
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemLinkProps extends ComponentProps<typeof RACLink> {}

/**
 * {@linkcode NavigationTreeItemLink} links to the `href` of its {@linkcode NavigationTreeItem}, or folds it if it has none.
 */
export function NavigationTreeItemLink(props: NavigationTreeItemLinkProps) {
    return (
        <RACLink
            {...props}
            className={(renderProps) =>
                twMerge(
                    collectionItemContentStyles(),
                    'flex min-w-0 flex-1 cursor-default gap-1.5 px-3 outline-0',
                    // an icon at either end has less space beside it
                    'has-[>*+svg:last-child]:pr-2 has-[>svg:first-child]:pl-2',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
NavigationTreeItemLink.displayName = 'NavigationTreeItemLink'
