import type { ReactNode } from 'react'

import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

export type ActionNodes = [ReactNode, ReactNode?]

const actionsStyle = tv({
  base: '',
  variants: {
    actions: {
      1: '',
      2: 'flex gap-2',
    },
  },
})

export function renderActionNodes({ actions, className }: { actions: ActionNodes | undefined; className?: string }) {
  if (!Array.isArray(actions)) return null

  return (
    <div
      className={twMerge(
        actionsStyle({
          actions: actions.length,
        }),
        'shrink-0',
        className
      )}
    >
      {actions}
    </div>
  )
}
