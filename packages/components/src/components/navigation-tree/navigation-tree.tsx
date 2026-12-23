'use client'

import type { CSSProperties, ForwardedRef, ReactNode } from 'react'
import type {
    NavigationTreeItemProps as RACNavigationTreeItemProps,
    NavigationTreeItemRenderProps as RACNavigationTreeItemRenderProps,
    NavigationTreeProps as RACNavigationTreeProps,
} from 'react-aria-components'

import { IconChevronRight } from '@tabler/icons-react'
import {
    composeRenderProps,
    Button as RACButton,
    Link as RACLink,
    NavigationTree as RACNavigationTree,
    NavigationTreeItem as RACNavigationTreeItem,
    NavigationTreeItemContent as RACNavigationTreeItemContent,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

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
 * {@linkcode NavigationTree} is a sidebar's list of links, which folds into groups and marks the current page.
 *
 * @see https://react-aria.adobe.com/NavigationTree
 */
export function NavigationTree<T extends object>(props: NavigationTreeProps<T>) {
    return (
        <RACNavigationTree
            {...props}
            className={(renderProps) =>
                twMerge(
                    'flex w-full flex-col gap-px',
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
 * NavigationTreeItem
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemProps<T extends object> extends Omit<
    RACNavigationTreeItemProps<T>,
    'children' | 'textValue'
> {
    /**
     * The items that fold under this one.
     */
    children?: ReactNode
    /**
     * A number at the end of the row, such as how many messages are unread.
     */
    count?: number
    /**
     * A decorative icon before the title.
     */
    icon?: ReactNode
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
    /**
     * The item's text.
     */
    title: string
    /**
     * The item's visual style. A `category` is a small heading, and the items in it aren't indented.
     */
    variant?: 'category' | 'item'
}

/**
 * {@linkcode NavigationTreeItem} is a link in a {@linkcode NavigationTree}, or a group of links that folds.
 */
export function NavigationTreeItem<T extends object>({
    children,
    count,
    icon,
    title,
    variant = 'item',
    ...props
}: NavigationTreeItemProps<T>) {
    return (
        <RACNavigationTreeItem
            {...props}
            className={composeRenderProps(props.className, (className) =>
                navigationTreeItemStyles({ className, variant })
            )}
            data-variant={variant}
            style={composeRenderProps(
                props.style,
                (style, renderProps) =>
                    ({ '--indent': getIndent(renderProps), ...style }) as CSSProperties
            )}
            textValue={title}
        >
            <RACNavigationTreeItemContent>
                {({ hasChildItems }) => (
                    <>
                        <RACLink
                            className={twMerge(
                                'flex min-w-0 cursor-default items-center gap-2 py-1 pr-2 outline-0',
                                // each indent is as wide as an icon and its gap
                                'pl-[calc(--spacing(2)+var(--indent)*(1em+(--spacing(2))))]',
                                // the whole row is the link
                                props.href != null && 'flex-1'
                            )}
                        >
                            {icon != null ? <span className='svg-lh flex'>{icon}</span> : null}
                            <span className='truncate'>{title}</span>
                            {count != null ? (
                                <span className='text-lo-contrast ml-auto text-xs'>{count}</span>
                            ) : null}
                        </RACLink>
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
            {children}
        </RACNavigationTreeItem>
    )
}
NavigationTreeItem.displayName = 'NavigationTreeItem'

const navigationTreeItemStyles = tv({
    base: [
        'group/navigation-tree-item',
        'flex items-center',
        'text-lo-contrast font-medium',
        'focus-ring-inset rounded-sm select-none',
        'transition-colors forced-color-adjust-none',
        // hover
        'hover:bg-tint',
        // disabled
        'disabled:text-placeholder',
    ],
    variants: {
        variant: {
            category: 'text-xs not-first:mt-4',
            item: [
                'text-sm',
                // the current page, or the folded item that hides it
                'current:bg-tint current:text-hi-contrast',
                'data-current-ancestor:not-expanded:text-hi-contrast',
            ],
        },
    },
})

/**
 * Counts the items that an item is nested in, except categories.
 */
function getIndent({ id, state }: Pick<RACNavigationTreeItemRenderProps, 'id' | 'state'>): number {
    const parentId = state.collection.getItem(id)?.parentKey
    if (parentId == null) {
        return 0
    }

    const parentProps = state.collection.getItem(parentId)?.props as Record<string, unknown>
    return getIndent({ id: parentId, state }) + (parentProps['data-variant'] === 'category' ? 0 : 1)
}
