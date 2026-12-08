import type { ReactElement } from 'react'

import { twMerge } from 'tailwind-merge'

import { TransitionGroup } from '../../lib/transition-group'
import { enterExitStyles } from '../../styles/transition'

export interface AnimatedIconContainerProps {
  /** The icon on show, or `null` for none. Change it and the swap animates. */
  children: null | ReactElement

  className?: string
}

/** Crossfades between icons in one cell, whenever its child changes. */
export function AnimatedIconContainer({ children: icon, className }: AnimatedIconContainerProps) {
  return (
    <div className={twMerge('inline-grid place-items-center', className)}>
      <TransitionGroup>
        {icon == null ? null : (
          <div
            className={iconSlotStyles}
            key={getIconKey(icon)}
          >
            {icon}
          </div>
        )}
      </TransitionGroup>
    </div>
  )
}
AnimatedIconContainer.displayName = 'AnimatedIconContainer'

const iconSlotStyles = twMerge('col-start-1 row-start-1', enterExitStyles)

/** A swap is a different element type, or the same type under a different key. */
function getIconKey(icon: ReactElement) {
  return `${getTypeId(icon.type)}:${icon.key ?? ''}`
}

function getTypeId(type: ReactElement['type']) {
  if (typeof type === 'string') return type
  let id = typeIds.get(type)
  if (id == null) {
    typeCount += 1
    id = String(typeCount)
    typeIds.set(type, id)
  }
  return id
}

const typeIds = new WeakMap<object, string>()
let typeCount = 0
