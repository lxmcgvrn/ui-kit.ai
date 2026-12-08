import type { DisclosurePanelProps as RACDisclosurePanelProps, DisclosureProps as RACDisclosureProps } from 'react-aria-components'

import { LucideChevronRight } from 'lucide-react'
import { composeRenderProps, Disclosure as RACDisclosure, DisclosurePanel as RACDisclosurePanel } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { ButtonProps } from '../button/button'

import { Button } from '../button/button'

/* -------------------------------------------------------------------------------------------------
 * Disclosure
 * -----------------------------------------------------------------------------------------------*/

export interface DisclosureProps extends RACDisclosureProps {}

/** A disclosure component that shows and hides content when triggered. */
export function Disclosure(props: DisclosureProps) {
  return (
    <RACDisclosure
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('group', className))}
    />
  )
}
Disclosure.displayName = 'Disclosure'

/* -------------------------------------------------------------------------------------------------
 * Disclosure panel
 * -----------------------------------------------------------------------------------------------*/

export interface DisclosurePanelProps extends RACDisclosurePanelProps {}

/** Content that appears or disappears when the user toggles the disclosure. */
export function DisclosurePanel(props: DisclosurePanelProps) {
  return (
    <RACDisclosurePanel
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('text-sm', className))}
    />
  )
}
DisclosurePanel.displayName = 'DisclosurePanel'

/* -------------------------------------------------------------------------------------------------
 * Disclosure button
 * -----------------------------------------------------------------------------------------------*/

export interface DisclosureButtonProps extends ButtonProps {
  /** The button's visual weight. Defaults to `tertiary`. */
  variant?: ButtonProps['variant']
}

/** Toggles a {@link Disclosure}; `isIcon` shrinks it to its rotating chevron. */
export function DisclosureButton({ children, className, isIcon = false, variant = 'tertiary', ...props }: DisclosureButtonProps) {
  const chevron = <LucideChevronRight className='group-expanded:rotate-90 ease-out-expo transition-transform duration-500' />

  return (
    <Button
      {...props}
      className={composeRenderProps(className, (className) => twMerge(isIcon ? undefined : 'w-full justify-start', className))}
      isIcon={isIcon}
      slot='trigger'
      // Without a label the chevron is the button, rather than its slot.
      slotLeft={isIcon ? undefined : chevron}
      variant={variant}
    >
      {isIcon ? chevron : children}
    </Button>
  )
}
DisclosureButton.displayName = 'DisclosureButton'
