/**
 * The one enter/exit transition, for children of a `TransitionGroup`.
 * @remarks Animates opacity, scale, and blur, never size. Layout around it snaps.
 */
export const enterExitStyles = [
  // transition
  'ease-out transition-[opacity,scale,filter] duration-200',
  'entering:starting:opacity-0 entering:starting:scale-95 entering:starting:blur-[1px]',
  'exiting:opacity-0 exiting:scale-95 exiting:blur-[1px]',
  'motion-reduce:transition-none',
]
