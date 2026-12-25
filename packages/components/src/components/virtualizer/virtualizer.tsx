"use client";

import type { VirtualizerProps as RACVirtualizerProps } from "react-aria-components";

import { Virtualizer as RACVirtualizer } from "react-aria-components";

import type { GridList } from "../grid-list/grid-list";
import type { Table } from "../table/table";
import type { Tree } from "../tree/tree";

export interface VirtualizerProps<O> extends RACVirtualizerProps<O> {}

/**
 * {@linkcode Virtualizer} keeps a long {@linkcode GridList}, {@linkcode Table} or {@linkcode Tree} fast, by rendering only the rows in view.
 *
 * @see https://react-aria.adobe.com/Virtualizer
 */
export function Virtualizer<O>(props: VirtualizerProps<O>) {
  return <RACVirtualizer {...props} />;
}
Virtualizer.displayName = "Virtualizer";
