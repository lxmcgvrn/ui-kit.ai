import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

export interface AnimatedTextProps {
  /** The text on show. Change it and the changed tail fades in. */
  children: string

  className?: string
}

/**
 * Fades in text as it changes, from the first changed character on.
 * @remarks Text before the change holds still, so appending moves nothing.
 */
export function AnimatedText({ children, className }: AnimatedTextProps) {
  const [segments, setSegments] = useState<Segments>(() => ({ list: [{ id: 0, text: children }], nextId: 1, text: children }))

  if (segments.text !== children) {
    setSegments(diffSegments(segments, children))
  }

  return (
    <span className={twMerge('whitespace-pre-wrap', className)}>
      {segments.list.map((segment) => (
        <span
          className={segmentStyles()}
          data-entering={segment.id > 0 || undefined}
          key={segment.id}
        >
          {segment.text}
        </span>
      ))}
    </span>
  )
}
AnimatedText.displayName = 'AnimatedText'

interface Segments {
  list: Segment[]
  nextId: number
  text: string
}

interface Segment {
  id: number
  text: string
}

/** Keeps what the old and new text share; the rest becomes one new segment. */
function diffSegments({ list, nextId, text }: Segments, next: string): Segments {
  let shared = 0
  while (shared < text.length && shared < next.length && text[shared] === next[shared]) shared += 1

  const kept: Segment[] = []
  let offset = 0
  for (const segment of list) {
    if (offset >= shared) break
    kept.push({ ...segment, text: segment.text.slice(0, shared - offset) })
    offset += segment.text.length
  }

  const tail = next.slice(shared)
  return {
    list: tail === '' ? kept : [...kept, { id: nextId, text: tail }],
    nextId: nextId + 1,
    text: next,
  }
}

const segmentStyles = tv({
  base: [
    // transition
    'ease-out-expo transition-[opacity,scale,filter] duration-1000',
    'entering:starting:opacity-0 entering:starting:blur-[1px]',
    'motion-reduce:transition-none',
  ],
})
