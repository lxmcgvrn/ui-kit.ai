import { type RefObject, use, useId, useLayoutEffect } from 'react'
import {
  TooltipContext as RACTooltipContext,
  TooltipTriggerStateContext as RACTooltipTriggerStateContext,
  useSlottedContext,
} from 'react-aria-components'

/* -------------------------------------------------------------------------------------------------
 * Use tooltip handoff
 * -----------------------------------------------------------------------------------------------*/

/** Flags a tooltip that opens beside another, and sends the old one off toward it. */
export function useTooltipHandoff(tooltipRef: RefObject<HTMLElement | null>) {
  const id = useId()
  const isOpen = use(RACTooltipTriggerStateContext)?.isOpen ?? false
  const triggerRef = useSlottedContext(RACTooltipContext)?.triggerRef

  useLayoutEffect(() => {
    const trigger = triggerRef?.current
    const tooltip = tooltipRef.current
    if (!isOpen || trigger == null || tooltip == null) return

    // A reopened tooltip must not carry flags from its last hand-off.
    delete tooltip.dataset.handoff
    delete tooltip.dataset.slideOut

    const spot = centerOf(trigger)
    // A tooltip reopened mid-exit is the last one shown: no hand-off from itself.
    const previous = shown?.id === id ? null : shown
    const handoff = handoffFrom(previous, spot, performance.now())
    if (handoff != null && previous != null) {
      tooltip.dataset.handoff = ''
      setOffset(tooltip, '--handoff', handoff)
      // Offset first, flag second: one style change, so no transition retargets.
      setOffset(previous.element, '--exit', { x: -handoff.x, y: -handoff.y })
      previous.element.dataset.slideOut = ''
    }

    shown = { ...spot, closedAt: null, element: tooltip, id }

    return () => {
      if (shown?.id === id) shown = { ...shown, closedAt: performance.now() }
    }
  }, [id, isOpen, tooltipRef, triggerRef])
}

/** Shared by every tooltip, so one can pick up where another left off. */
let shown: null | (Shown & { element: HTMLElement }) = null

function centerOf(element: Element): Spot {
  const rect = element.getBoundingClientRect()

  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
}

/** Sets the `-x` and `-y` variables of `name`, in pixels, for the styles. */
function setOffset(element: HTMLElement, name: string, offset: Spot) {
  element.style.setProperty(`${name}-x`, `${String(offset.x)}px`)
  element.style.setProperty(`${name}-y`, `${String(offset.y)}px`)
}

/* -------------------------------------------------------------------------------------------------
 * Handoff from
 * -----------------------------------------------------------------------------------------------*/

/** The tooltip shown last: where its trigger sat, and when it went. */
export interface Shown extends Spot {
  closedAt: null | number
  id: string
}

/** Where a tooltip starts after a nearby one, or `null` to open as usual. */
export function handoffFrom(previous: null | Shown, next: Spot, now: number): null | Spot {
  if (previous == null) return null
  if (previous.closedAt != null && now - previous.closedAt > WINDOW_MS) return null

  const dx = next.x - previous.x
  const dy = next.y - previous.y
  if (Math.hypot(dx, dy) > REACH_PX) return null

  return offsetAlong(dx, dy)
}

/** A tooltip opened this soon after another one went counts as a hand-off. */
const WINDOW_MS = 500

/** Triggers further apart than this are not neighbours. */
const REACH_PX = 120

/** An offset along the axis the triggers are furthest apart on. */
function offsetAlong(dx: number, dy: number): Spot {
  const isHorizontal = Math.abs(dx) >= Math.abs(dy)
  const delta = isHorizontal ? dx : dy
  const offset = Math.abs(delta) < SAME_SPOT_PX ? 0 : -Math.sign(delta) * SLIDE_PX

  return isHorizontal ? { x: offset, y: 0 } : { x: 0, y: offset }
}

/** Triggers closer than this are in the same spot: there is no side to come from. */
const SAME_SPOT_PX = 4

/** How far a hand-off tooltip starts from its resting place. */
const SLIDE_PX = 12

/* -------------------------------------------------------------------------------------------------
 * Spot
 * -----------------------------------------------------------------------------------------------*/

/** A point on the page, in viewport pixels. */
export interface Spot {
  x: number
  y: number
}
