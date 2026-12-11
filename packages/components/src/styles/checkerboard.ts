/** The board a translucent color sits on, so its alpha reads as alpha. */
export function checkerboard(size: string) {
  return `repeating-conic-gradient(var(--theme-default-border-default) 0% 25%, transparent 0% 50%) 50% / ${size} ${size}`
}
