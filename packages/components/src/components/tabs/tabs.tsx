"use client";

import type { ForwardedRef } from "react";
import type {
  TabListProps as RACTabListProps,
  TabPanelProps as RACTabPanelProps,
  TabProps as RACTabProps,
  TabsProps as RACTabsProps,
} from "react-aria-components";

import {
  composeRenderProps,
  Tab as RACTab,
  TabList as RACTabList,
  TabPanel as RACTabPanel,
  Tabs as RACTabs,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";

/* -----------------------------------------------------------------------------
 * Tabs
 * ---------------------------------------------------------------------------*/

export interface TabsProps extends RACTabsProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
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
      className={composeRenderProps(
        props.className,
        (className, { orientation }) => tabsStyles({ className, orientation }),
      )}
    />
  );
}
Tabs.displayName = "Tabs";

const tabsStyles = tv({
  base: ["flex", "w-full"],
  variants: {
    orientation: {
      horizontal: "flex-col",
      vertical: "flex-row",
    },
  },
});

/* -----------------------------------------------------------------------------
 * TabList
 * ---------------------------------------------------------------------------*/

export interface TabListProps<T extends object> extends RACTabListProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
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
        }),
      )}
    />
  );
}
TabList.displayName = "TabList";

const tabListStyles = tv({
  base: [
    "group/tabs",
    "relative",
    "flex",
    "max-w-full",
    "after:grow after:border-lo-contrast",
  ],
  variants: {
    orientation: {
      horizontal: [
        "flex-row",
        "scrollbar-none overflow-x-auto",
        "after:border-b",
      ],
      vertical: ["flex-col", "after:border-r"],
    },
  },
});

/* -----------------------------------------------------------------------------
 * Tab
 * ---------------------------------------------------------------------------*/

export interface TabProps extends RACTabProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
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
        }),
      )}
    />
  );
}
Tab.displayName = "Tab";

const tabStyles = tv({
  base: [
    "relative isolate",
    "flex items-center",
    "px-5 py-2.75",
    "text-sm font-medium whitespace-nowrap text-lo-contrast",
    "border-lo-contrast",
    "cursor-pointer outline-0",
    "duration-150 ease-out motion-safe:transition-colors",
    "hover:text-hi-contrast",
    "pressed:text-hi-contrast",
    "disabled:cursor-not-allowed disabled:text-placeholder",
    "group-orientation-horizontal/tabs:border-b",
    "group-orientation-vertical/tabs:border-r",
    "selected:text-hi-contrast",
    "selected:border-(--theme-default-bg-accent-lo-contrast)",
    "selected:disabled:text-lo-contrast",
    // on `before:`, because rounding the tab would bend its line
    "before:absolute before:inset-1.5 before:-z-10",
    "before:rounded-sm",
    "before:outline-focus",
    "before:duration-150 before:ease-out",
    "before:motion-safe:transition-colors",
    "hover:before:bg-tint-lo-contrast",
    "pressed:before:bg-tint-md-contrast",
    "focus-visible:before:outline-2",
    "forced-color-adjust-none",
  ],
});

/* -----------------------------------------------------------------------------
 * TabPanel
 * ---------------------------------------------------------------------------*/

export interface TabPanelProps extends RACTabPanelProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TabPanel} holds the content of one tab.
 */
export function TabPanel(props: TabPanelProps) {
  return (
    <RACTabPanel
      {...props}
      className={mergeClassName(
        "flex-1 rounded-sm focus-ring",
        props.className,
      )}
    />
  );
}
TabPanel.displayName = "TabPanel";
