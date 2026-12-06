import type { Transition } from 'motion/react'

/** Matches the `ease-out-expo` token in `index.css`. */
const EASE_OUT_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1]

/** Matches `duration-500`, the default for movement and enter/exit. */
export const TRANSITION: Transition = { duration: 0.5, ease: EASE_OUT_EXPO }

/** Matches `duration-750`, for one icon swapping for another. */
export const ICON_TRANSITION: Transition = { duration: 0.75, ease: EASE_OUT_EXPO }

/** Fades content in and out, as CSS `starting:` and `exiting:` styles did. */
export const FADE = {
  animate: { filter: 'blur(0px)', opacity: 1 },
  exit: { filter: 'blur(1px)', opacity: 0 },
  initial: { filter: 'blur(1px)', opacity: 0 },
}

/** Set inline, so Motion corrects the corners while `layout` scales a pill. */
export const PILL_RADIUS = { borderRadius: 9999 }
