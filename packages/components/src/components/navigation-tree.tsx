import type { CSSProperties } from 'react'
import type { NavigationTreeProps as AriaNavigationTreeProps } from 'react-aria-components'

import { ChevronDownIcon } from 'lucide-react'
import {
    Button as AriaButton,
    Link as AriaLink,
    NavigationTree as AriaNavigationTree,
    NavigationTreeItem as AriaNavigationTreeItem,
    NavigationTreeItemContent as AriaNavigationTreeItemContent,
    Collection,
    composeRenderProps,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { NavigationTreeItemSchema } from '../types/options'

/**
 * Props for a `NavigationTree`.
 */
export type NavigationTreeProps = Omit<
    AriaNavigationTreeProps<NavigationTreeItemSchema>,
    'children' | 'items'
> & {
    items: NavigationTreeItemSchema[]
}

/**
 * Nested links for a sidebar, with the current page and its parents marked.
 * Set `selectedRoute` to the current path, to mark the item with that `href`.
 */
export function NavigationTree({ className, items, ...props }: NavigationTreeProps) {
    return (
        <AriaNavigationTree
            {...props}
            className={composeRenderProps(className, (className) =>
                twMerge('flex flex-col gap-px outline-0', className)
            )}
            items={items}
        >
            {(item) => (
                <NavigationTreeNode
                    indent={0}
                    item={item}
                />
            )}
        </AriaNavigationTree>
    )
}
NavigationTree.displayName = 'NavigationTree'

const navigationTreeItemStyles = tv({
    base: [
        'group/navigation-tree-item',
        'flex h-7 items-center',
        'rounded -outline-offset-2',
        'text-lo-contrast font-medium',
        'cursor-default select-none',
        'forced-color-adjust-none',
        'transition-colors',
        // hover
        'hover:bg-tint',
        // pressed
        'pressed:bg-tint',
        // disabled
        'disabled:text-placeholder',
    ],
    variants: {
        variant: {
            category: ['text-placeholder text-xs', 'not-first:mt-4'],
            item: [
                'text-sm',
                // current page
                'data-current:bg-tint data-current:text-hi-contrast',
                // a folded parent stands in for the current page it hides
                'data-current-ancestor:not-data-expanded:text-hi-contrast',
            ],
        },
    },
})

/** Fills the row, so the whole row navigates or folds. Indents per level. */
const rowContentStyles = twMerge(
    'flex h-full min-w-0 flex-1 items-center gap-2',
    'ps-[calc(--spacing(2)+var(--navigation-tree-indent)*--spacing(6))] pe-2',
    'cursor-default outline-none'
)

function NavigationTreeNode({ indent, item }: { indent: number; item: NavigationTreeItemSchema }) {
    const { href, icon, id, items, slotRight, textValue, variant = 'item' } = item
    // A category's items sit flush with it; an item's children step in.
    const childIndent = variant === 'category' ? indent : indent + 1

    return (
        <AriaNavigationTreeItem
            className={navigationTreeItemStyles({ variant })}
            href={href}
            id={id}
            style={{ '--navigation-tree-indent': indent } as CSSProperties}
            textValue={textValue}
        >
            <AriaNavigationTreeItemContent>
                {({ hasChildItems }) => {
                    const content = (
                        <>
                            {icon != null ? (
                                <span className='flex size-4 shrink-0 items-center justify-center [&_svg]:size-4'>
                                    {icon}
                                </span>
                            ) : null}
                            <span className='truncate'>{textValue}</span>
                            {/* Without a link, the row itself folds, so the chevron sits by the label. */}
                            {hasChildItems && href == null ? <NavigationTreeChevronButton /> : null}
                            {slotRight != null ? (
                                <span className='text-lo-contrast ms-auto text-xs tabular-nums'>
                                    {slotRight}
                                </span>
                            ) : null}
                        </>
                    )

                    return href == null ? (
                        <div className={rowContentStyles}>{content}</div>
                    ) : (
                        <>
                            <AriaLink className={rowContentStyles}>{content}</AriaLink>
                            {hasChildItems ? (
                                <NavigationTreeChevronButton className='me-1.5' />
                            ) : null}
                        </>
                    )
                }}
            </AriaNavigationTreeItemContent>
            {items != null ? (
                <Collection items={items}>
                    {(child) => (
                        <NavigationTreeNode
                            indent={childIndent}
                            item={child}
                        />
                    )}
                </Collection>
            ) : null}
        </AriaNavigationTreeItem>
    )
}
NavigationTreeNode.displayName = 'NavigationTreeNode'

/** Folds the row. React Aria labels it, and keeps it out of the tab order. */
function NavigationTreeChevronButton({ className }: { className?: string }) {
    return (
        <AriaButton
            className={twMerge(
                'flex size-4 shrink-0 items-center justify-center rounded',
                'text-placeholder hover:text-hi-contrast cursor-pointer',
                className
            )}
            slot='chevron'
        >
            <ChevronDownIcon
                aria-hidden
                className={twMerge(
                    'size-3.5 shrink-0',
                    'transition-transform ease-out',
                    '-rotate-90 group-data-expanded/navigation-tree-item:rotate-0'
                )}
            />
        </AriaButton>
    )
}
NavigationTreeChevronButton.displayName = 'NavigationTreeChevronButton'
