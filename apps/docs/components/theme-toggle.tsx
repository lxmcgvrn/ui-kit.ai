'use client'

import { Button } from '@ui-kit.ai/components'
import { LucideMoon, LucideSun } from 'lucide-react'
import { useTheme } from 'next-themes'

/** Flips between light and dark; CSS picks the icon, so it renders on the server. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      aria-label='Toggle dark mode'
      isIcon
      onPress={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
      }}
      variant='tertiary'
    >
      <LucideSun className='dark:hidden' />
      <LucideMoon className='not-dark:hidden' />
    </Button>
  )
}
