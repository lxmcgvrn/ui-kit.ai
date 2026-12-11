import type {
  TabListProps as RACTabListProps,
  TabPanelProps as RACTabPanelProps,
  TabProps as RACTabProps,
  TabsProps as RACTabsProps,
} from 'react-aria-components'

import { createContext, use } from 'react'
import { composeRenderProps, Tab as RACTab, TabList as RACTabList, TabPanel as RACTabPanel, Tabs as RACTabs } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

/* -------------------------------------------------------------------------------------------------
 * Tabs variant
 * -----------------------------------------------------------------------------------------------*/

/** Visual treatment for the selected tab. */
export type TabsVariant = 'segmented' | 'underline'

/* -------------------------------------------------------------------------------------------------
 * Tabs
 * -----------------------------------------------------------------------------------------------*/

export interface TabsProps extends RACTabsProps {
  /** `underline` rules off the selected tab; `segmented` sits it in a pill. */
  variant?: TabsVariant
}

/** Groups content into sections the user can switch between. */
export function Tabs({ className, variant = 'underline', ...props }: TabsProps) {
  return (
    <TabsVariantContext value={variant}>
      <RACTabs
        {...props}
        className={composeRenderProps(className, (className) => twMerge('group/tabs orientation-horizontal:flex-col flex', className))}
      />
    </TabsVariantContext>
  )
}
Tabs.displayName = 'Tabs'

/** Lets `TabList` and `Tab` read the variant set once on the parent `Tabs`. */
const TabsVariantContext = createContext<TabsVariant>('underline')
TabsVariantContext.displayName = 'TabsVariantContext'

/* -------------------------------------------------------------------------------------------------
 * Tab list
 * -----------------------------------------------------------------------------------------------*/

export interface TabListProps<T extends object = object> extends RACTabListProps<T> {}

/** The row of {@link Tab}s within a {@link Tabs}. */
export function TabList<T extends object>({ className, ...props }: TabListProps<T>) {
  const variant = use(TabsVariantContext)

  return (
    <RACTabList
      {...props}
      className={composeRenderProps(className, (className) => tabListStyles({ className, variant }))}
    />
  )
}
TabList.displayName = 'TabList'

const tabListStyles = tv({
  base: 'no-scrollbar orientation-vertical:flex-col orientation-vertical:items-start relative flex max-w-full',
  variants: {
    variant: {
      // A recessed track, which the active tab lifts off.
      segmented: 'bg-neutral-3 dark:bg-neutral-1 border-neutral-a4 w-fit gap-1 rounded-md border p-0.5',
      // The rule runs on past the last tab, to the edge of the list.
      underline: `orientation-horizontal:after:border-neutral-a4 orientation-horizontal:after:grow orientation-horizontal:after:border-b
      orientation-horizontal:after:content-['']`,
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Tab
 * -----------------------------------------------------------------------------------------------*/

export interface TabProps extends RACTabProps {}

/** Switches to its panel on click, tap, or arrow key. */
export function Tab({ className, ...props }: TabProps) {
  const variant = use(TabsVariantContext)

  return (
    <RACTab
      {...props}
      className={composeRenderProps(className, (className) => tabStyles({ className, variant }))}
    />
  )
}
Tab.displayName = 'Tab'

const tabStyles = tv({
  base: [
    'group-orientation-vertical/tabs:w-full flex items-center px-4 py-1.5',
    'text-neutral-11 cursor-pointer text-sm font-medium whitespace-nowrap forced-color-adjust-none',
    'pressed:text-neutral-11 hover:text-neutral-12 selected:text-neutral-12',
    'disabled:text-neutral-10 disabled:selected:text-neutral-11',
  ],
  variants: {
    variant: {
      // The active tab lifts off the track, to match a card.
      segmented: [
        'rounded-sm border border-transparent outline-offset-0 transition-colors',
        'hover:bg-neutral-4 pressed:bg-neutral-5',
        'selected:bg-neutral-2 selected:shadow-xs selected:border-neutral-a4',
      ],
      underline: [
        'border-neutral-a4 selected:border-neutral-12 -outline-offset-4',
        'group-orientation-horizontal/tabs:border-b group-orientation-vertical/tabs:border-r',
      ],
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Tab panel
 * -----------------------------------------------------------------------------------------------*/

export interface TabPanelProps extends RACTabPanelProps {}

/** The content for a single {@link Tab}. */
export function TabPanel({ className, ...props }: TabPanelProps) {
  return (
    <RACTabPanel
      {...props}
      className={composeRenderProps(className, (className) => twMerge('flex-1', className))}
    />
  )
}
TabPanel.displayName = 'TabPanel'
