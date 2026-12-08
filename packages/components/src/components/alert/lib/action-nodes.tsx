import type { ReactNode } from 'react'

import { twMerge } from 'tailwind-merge'

/** One or two actions, such as buttons, shown side by side. */
export type ActionNodes = [ReactNode, ReactNode?]

/** Wraps `actions` in a row, or renders nothing without them. */
export function renderActionNodes({ actions, className }: { actions: ActionNodes | undefined; className?: string }) {
  if (!Array.isArray(actions)) return null

  return <div className={twMerge(actions.length === 2 && 'flex gap-2', 'shrink-0', className)}>{actions}</div>
}
