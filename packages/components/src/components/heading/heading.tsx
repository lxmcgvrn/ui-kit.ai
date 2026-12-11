import type { HeadingProps as RACHeadingProps } from 'react-aria-components'

import { Heading as RACHeading } from 'react-aria-components'
import { tv } from 'tailwind-variants'

export interface HeadingProps extends Omit<RACHeadingProps, 'level'> {
  /** Sets both the rendered element — `h1` through `h6` — and the typography scale. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

/** Renders a semantic heading with preset typography styles. */
export function Heading({ className, level = 3, ...props }: HeadingProps) {
  return (
    <RACHeading
      {...props}
      className={headingStyles({ className, level })}
      level={level}
    />
  )
}
Heading.displayName = 'Heading'

const headingStyles = tv({
  base: 'text-hi-contrast mb-4',
  variants: {
    level: {
      1: 'text-3xl font-bold',
      2: 'text-2xl font-bold',
      3: 'text-xl font-semibold',
      4: 'text-lg font-semibold',
      5: 'text-base font-semibold',
      6: 'text-base font-semibold',
    },
  },
})
