import type { DropZoneProps as RACDropZoneProps, TextProps as RACTextProps } from 'react-aria-components'

import { composeRenderProps, DropZone as RACDropZone, Text as RACText } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

/* -------------------------------------------------------------------------------------------------
 * Drop zone
 * -----------------------------------------------------------------------------------------------*/

export interface DropZoneProps extends RACDropZoneProps {}

/** An area that accepts files or objects dropped onto it. */
export function DropZone(props: DropZoneProps) {
  return (
    <RACDropZone
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge(dropZoneStyles(), className))}
    />
  )
}
DropZone.displayName = 'DropZone'

const dropZoneStyles = tv({
  base: [
    'flex w-full flex-col items-center justify-center gap-2 p-6',
    'text-neutral-11 text-center text-base text-balance',
    'border-neutral-a5 rounded-sm border border-dashed transition-colors',
    // Scoped to direct children, so a button's own icon keeps its size.
    '[&>svg]:size-8 [&>svg]:shrink-0 [&>svg]:[&>*]:stroke-[1.5]',
    'hover:border-neutral-a6',
    'drop-target:border-neutral-a6 drop-target:bg-neutral-4 drop-target:border-solid',
    'drop-target:forced-colors:border-[Highlight]',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
})

/* -------------------------------------------------------------------------------------------------
 * Drop zone label
 * -----------------------------------------------------------------------------------------------*/

export interface DropZoneLabelProps extends RACTextProps {}

/** The visible label for a {@link DropZone}, also announced as its accessible name. */
export function DropZoneLabel(props: DropZoneLabelProps) {
  return (
    <RACText
      {...props}
      className={twMerge('text-neutral-12 text-base font-medium', props.className)}
      slot='label'
    />
  )
}
DropZoneLabel.displayName = 'DropZoneLabel'
