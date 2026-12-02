import type { ReactNode } from 'react'

import { LayoutHeader } from '@/components/layout'
import { SearchButton } from '@/components/search'
import { ButtonThemeEditorNav } from '@/components/theme-editor'
import { ThemeToggle } from '@/components/theme-toggle'
import { GITHUB_URL } from '@/lib/site'
import { Link } from '@ui-kit.ai/components'

/** The top bar for the home page and the docs: name, search and site controls. */
export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <LayoutHeader>
      <Link
        className='text-hi-contrast font-mono text-sm font-medium no-underline'
        href='/'
      >
        @ui-kit.ai
      </Link>
      {children}

      <div className='ms-auto flex items-center gap-1'>
        <div className='w-56 max-sm:hidden'>
          <SearchButton />
        </div>
        <ButtonThemeEditorNav />
        <ThemeToggle />
        <Link
          className='ms-2 text-sm max-sm:hidden'
          href={GITHUB_URL}
          target='_blank'
        >
          GitHub
        </Link>
      </div>
    </LayoutHeader>
  )
}
