import type { ComponentProps } from 'react'

import { LucideCheck, LucideCopy } from 'lucide-react'

import { useCopyConfirmation } from '../../lib/hooks/use-copy-confirmation'
import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'
import { Button } from '../button/button'

export interface ButtonCopyProps extends Omit<ComponentProps<typeof Button>, 'children' | 'isIcon' | 'onPress' | 'slotLeft'> {
  /** Names what pressing copies, since the icon says nothing on its own. */
  'aria-label': string

  /** Builds the string to copy. Runs on press, not on render. */
  getValue: () => string
}

/** Copies a value to the clipboard, then confirms it on screen and aloud. */
export function ButtonCopy({ getValue, ...props }: ButtonCopyProps) {
  const { confirmCopy, hasCopied } = useCopyConfirmation()

  const onPress = async () => {
    try {
      await navigator.clipboard.writeText(getValue())
    } catch {
      return
    }

    confirmCopy()
  }

  return (
    <>
      <Button
        {...props}
        isIcon
        onPress={() => void onPress()}
      >
        <AnimatedIconContainer>{hasCopied ? <LucideCheck /> : <LucideCopy />}</AnimatedIconContainer>
      </Button>
      {/* Screen readers hear nothing from the icon swap, so say it. */}
      <span
        className='sr-only'
        role='status'
      >
        {hasCopied ? 'Copied' : ''}
      </span>
    </>
  )
}
ButtonCopy.displayName = 'ButtonCopy'
