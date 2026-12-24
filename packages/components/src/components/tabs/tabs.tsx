'use client'

import type { ForwardedRef } from 'react'
import type {
    TabListProps as RACTabListProps,
    TabPanelProps as RACTabPanelProps,
    TabProps as RACTabProps,
    TabsProps as RACTabsProps,
} from 'react-aria-components'

import {
    composeRenderProps,
    Tab as RACTab,
    TabList as RACTabList,
    TabPanel as RACTabPanel,
    Tabs as RACTabs,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

/* -----------------------------------------------------------------------------
 * Tabs
 * ---------------------------------------------------------------------------*/

export interface TabsProps extends RACTabsProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode Tabs} organize content into panels, showing one at a time, which a user picks from a list of tabs.
 *
 * @see https://react-aria.adobe.com/Tabs
 */
export function Tabs(props: TabsProps) {
    return (
        <RACTabs
            {...props}
            className={(renderProps) =>
                twMerge(
                    'orientation-horizontal:flex-col flex w-full',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
Tabs.displayName = 'Tabs'

/* -----------------------------------------------------------------------------
 * TabList
 * ---------------------------------------------------------------------------*/

export interface TabListProps<T extends object> extends RACTabListProps<T> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode TabList} holds the tabs a user switches between in {@linkcode Tabs}. Give each {@linkcode Tab} the `id` of
 * its {@linkcode TabPanel}.
 */
export function TabList<T extends object>(props: TabListProps<T>) {
    return (
        <RACTabList
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                tabListStyles({
                    ...renderProps,
                    className,
                })
            )}
        />
    )
}
TabList.displayName = 'TabList'

const tabListStyles = tv({
    base: [
        'group/tabs',
        'relative flex max-w-full',
        // carries the tabs' line to the end of the list
        'after:border-lo-contrast after:grow',
    ],
    variants: {
        orientation: {
            horizontal: 'scrollbar-none flex-row overflow-x-auto after:border-b',
            vertical: 'flex-col after:border-r',
        },
    },
})

/* -----------------------------------------------------------------------------
 * Tab
 * ---------------------------------------------------------------------------*/

export interface TabProps extends RACTabProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode Tab} is the title of one tab, in a {@linkcode TabList}.
 */
export function Tab(props: TabProps) {
    return (
        <RACTab
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                tabStyles({
                    ...renderProps,
                    className,
                })
            )}
        />
    )
}
Tab.displayName = 'Tab'

const tabStyles = tv({
    base: [
        'px-5 py-2.5',
        // outlines the text, so that the tab's own corners, and its line, stay straight
        'relative outline-0 before:absolute before:inset-x-3 before:inset-y-1.5 before:rounded-sm',
        'before:outline-focus focus-visible:before:outline-2',
        'text-lo-contrast text-sm whitespace-nowrap',
        'font-medium',
        'flex items-center',
        'cursor-pointer',
        // pressed
        'pressed:text-lo-contrast',
        // hover
        'hover:text-hi-contrast',
        // selected
        'selected:text-hi-contrast',
        'selected:border-(--theme-default-bg-primary)',
        // disabled
        'disabled:text-placeholder',
        'disabled:selected:text-lo-contrast forced-color-adjust-none',
        // horizontal
        'group-orientation-horizontal/tabs:border-b',
        'group-orientation-horizontal/tabs:border-lo-contrast',
        // vertical
        'group-orientation-vertical/tabs:border-r',
        'group-orientation-vertical/tabs:border-lo-contrast',
    ],
})

/* -----------------------------------------------------------------------------
 * TabPanel
 * ---------------------------------------------------------------------------*/

export interface TabPanelProps extends RACTabPanelProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode TabPanel} holds the content of one tab.
 */
export function TabPanel(props: TabPanelProps) {
    return (
        <RACTabPanel
            {...props}
            className={(renderProps) =>
                twMerge(
                    'focus-ring flex-1 rounded-sm',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
TabPanel.displayName = 'TabPanel'
