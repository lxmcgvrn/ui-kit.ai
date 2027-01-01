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
      className={mergeClassName(
        "orientation-horizontal:flex-col flex w-full",
        props.className,
      )}
    />
  );
}
Tabs.displayName = "Tabs";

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
    // layout
    "group/tabs relative flex max-w-full",
    // after
    // carries the tabs' line to the end of the list
    "after:border-lo-contrast after:grow",
  ],
  variants: {
    orientation: {
      horizontal: "scrollbar-none flex-row overflow-x-auto after:border-b",
      vertical: "flex-col after:border-r",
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
    // layout
    "relative isolate flex items-center",
    // spacing
    "px-5 py-2.75",
    // color
    "text-lo-contrast forced-color-adjust-none",
    // text
    "text-sm font-medium whitespace-nowrap",
    // behavior
    "cursor-pointer",
    // motion
    "transition-colors ease-out",
    // before
    // outlines and tints the text, so that the tab's own corners, and its line, stay straight
    "before:absolute before:inset-1.5 before:-z-10 before:rounded-sm",
    "before:outline-focus before:transition-colors before:ease-out",
    // context
    "group-orientation-horizontal/tabs:border-b group-orientation-horizontal/tabs:border-lo-contrast",
    "group-orientation-vertical/tabs:border-r group-orientation-vertical/tabs:border-lo-contrast",
    // hover
    "hover:text-hi-contrast",
    "hover:before:bg-tint-lo-contrast",
    // focus
    "outline-0",
    "focus-visible:before:outline-2",
    // pressed
    "pressed:text-hi-contrast",
    "pressed:before:bg-tint-md-contrast",
    // disabled
    "disabled:text-placeholder disabled:cursor-not-allowed",
    // selected
    "selected:border-(--theme-default-bg-accent-lo-contrast) selected:text-hi-contrast",
    "selected:disabled:text-lo-contrast",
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
        "focus-ring flex-1 rounded-sm",
        props.className,
      )}
    />
  );
}
TabPanel.displayName = "TabPanel";
