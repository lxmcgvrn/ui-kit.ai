import type { RefObject } from 'react'

import { useCallback, useLayoutEffect, useRef } from 'react'

/** How far each resize animates, so every label resizes at the same speed. */
const CLAMPED_DISTANCE = 32

interface FitWidthOptions {
  /** Sits inside the element at its natural width. Defaults to its first child. */
  contentRef?: RefObject<HTMLElement | null>

  /** Grows in from nothing on mount. */
  growsIn?: boolean

  /** Shrinks the element to nothing and closes its parent's gap. */
  isCollapsed?: boolean

  /** Clips its content, and takes the width. Its CSS sets the transition. */
  ref: RefObject<HTMLElement | null>
}

/**
 * Sizes an element to fit its content, animating up to {@link CLAMPED_DISTANCE}.
 * @remarks Collapsing also closes the parent's gap with a negative margin.
 */
export function useFitWidth({ contentRef, growsIn = false, isCollapsed = false, ref }: FitWidthOptions) {
  const targetRef = useRef<number>(undefined)

  const fit = useCallback(() => {
    const element = ref.current
    const content = readContent(ref, contentRef)
    if (element == null || content == null) return

    // Borders stay at zero width, so the margin cancels them with the gap.
    const borders = element.offsetWidth - element.clientWidth
    element.style.marginInlineEnd = isCollapsed ? px(-(readGap(element) + borders)) : ''
    const target = isCollapsed ? 0 : content.getBoundingClientRect().width + borders
    if (targetRef.current === target) return

    const isFirst = targetRef.current === undefined
    targetRef.current = target
    if (isFirst && !growsIn) {
      jumpTo(element, target)
      return
    }

    // Reading the width flushes styles, so it holds the on-screen width.
    resize(element, isFirst ? 0 : element.getBoundingClientRect().width, target)
  }, [contentRef, growsIn, isCollapsed, ref])

  useLayoutEffect(() => {
    fit()
    const content = readContent(ref, contentRef)
    if (content == null) return

    // Reports content resizes before paint, from text changes to web fonts.
    const observer = new ResizeObserver(fit)
    observer.observe(content)
    return () => {
      observer.disconnect()
    }
  }, [contentRef, fit, ref])
}

/** Sets the width without a transition. */
function jumpTo(element: HTMLElement, width: number) {
  element.style.transition = 'none'
  element.style.width = px(width)
  element.getBoundingClientRect()
  element.style.transition = ''
}

function px(value: number) {
  return `${String(value)}px`
}

function readContent(ref: RefObject<HTMLElement | null>, contentRef?: RefObject<HTMLElement | null>) {
  return contentRef?.current ?? ref.current?.firstElementChild ?? null
}

function readGap(element: HTMLElement) {
  const parent = element.parentElement
  return parent == null ? 0 : Number.parseFloat(getComputedStyle(parent).columnGap) || 0
}

/** Jumps to {@link CLAMPED_DISTANCE} short of the target, then transitions. */
function resize(element: HTMLElement, from: number, target: number) {
  const distance = target - from
  jumpTo(element, Math.abs(distance) > CLAMPED_DISTANCE ? target - Math.sign(distance) * CLAMPED_DISTANCE : from)
  element.style.width = px(target)
}
