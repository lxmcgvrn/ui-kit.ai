import type { ReactElement, TransitionEvent } from 'react'

import { useCallback, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

const containerStyles = tv({
  base: 'inline-grid place-items-center',
})

const iconSlotStyles = tv({
  base: [
    'col-start-1 row-start-1',
    // transition
    'ease-out-expo transition-[scale,opacity,filter] duration-750',
    // Fades to and from nothing; scales and blurs between icons.
    'data-entered:starting:opacity-0 data-swapped:starting:scale-50 data-swapped:starting:blur-[1px]',
    'exiting:delay-0 exiting:opacity-0 exiting:data-swapped:scale-50 exiting:data-swapped:blur-[1px]',
    'motion-reduce:transition-none',
  ],
})

export interface AnimatedIconContainerProps {
  /** The icon on show, or `null` for none. Change it and the swap animates. */
  children: null | ReactElement

  className?: string
}

interface IconSlot {
  icon: null | ReactElement
  id: number
  /** It replaced another icon, rather than nothing. */
  isSwap: boolean
}

interface IconSlotProps {
  isExiting: boolean
  isSwapped: boolean
  onExited: (id: number) => void
  slot: IconSlot
}

interface Swap {
  current: IconSlot
  exiting: IconSlot | null
}

/** Drops an outgoing icon when no transition event ever arrives to drop it. */
const EXIT_FALLBACK_MS = 1000

/** Animates between icons, in and out of the same cell, whenever its child changes. */
export function AnimatedIconContainer({ children: icon, className }: AnimatedIconContainerProps) {
  const [swap, setSwap] = useState<Swap>(() => ({ current: { icon, id: 0, isSwap: false }, exiting: null }))

  if (isDifferentIcon(swap.current.icon, icon)) {
    // Leaving `null` has nothing to exit, so an icon still on its way out stays.
    const outgoing = swap.current.icon == null ? swap.exiting : swap.current
    setSwap({ current: { icon, id: swap.current.id + 1, isSwap: outgoing != null }, exiting: outgoing })
  }

  const onExited = useCallback((id: number) => {
    setSwap((previous) => (previous.exiting?.id === id ? { ...previous, exiting: null } : previous))
  }, [])

  const current = { ...swap.current, icon }
  const stack = [swap.exiting, current].filter((slot): slot is IconSlot => slot?.icon != null)

  return (
    <div className={twMerge(containerStyles(), className)}>
      {stack.map((slot) => (
        <IconSlotView
          isExiting={slot.id !== current.id}
          isSwapped={slot.id === current.id ? slot.isSwap : current.icon != null}
          key={slot.id}
          onExited={onExited}
          slot={slot}
        />
      ))}
    </div>
  )
}
AnimatedIconContainer.displayName = 'AnimatedIconContainer'

function IconSlotView({ isExiting, isSwapped, onExited, slot }: IconSlotProps) {
  const { icon, id } = slot

  useEffect(() => {
    if (!isExiting) {
      return
    }

    const timeout = setTimeout(() => {
      onExited(id)
    }, EXIT_FALLBACK_MS)

    return () => {
      clearTimeout(timeout)
    }
  }, [id, isExiting, onExited])

  /* Finished or interrupted, either way the outgoing icon leaves. */
  const onExitSettled = (event: TransitionEvent<HTMLDivElement>) => {
    if (isExiting && event.target === event.currentTarget) {
      onExited(id)
    }
  }

  return (
    <div
      aria-hidden={isExiting || undefined}
      className={iconSlotStyles()}
      data-entered={id > 0 || undefined}
      data-exiting={isExiting || undefined}
      data-swapped={isSwapped || undefined}
      // eslint-disable-next-line react/no-unknown-property -- React 19 event; the plugin's list lags.
      onTransitionCancel={onExitSettled}
      onTransitionEnd={onExitSettled}
    >
      {icon}
    </div>
  )
}
IconSlotView.displayName = 'IconSlotView'

/** A swap is a different element type, or the same type under a different key. */
function isDifferentIcon(previous: null | ReactElement, next: null | ReactElement) {
  return previous?.type !== next?.type || previous?.key !== next?.key
}
