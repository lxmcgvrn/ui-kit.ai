import type { ReactNode } from 'react'

import { SearchButton } from '@/components/search'
import { ButtonThemeEditorNav } from '@/components/theme-editor'
import { ThemeToggle } from '@/components/theme-toggle'
import { GITHUB_URL } from '@/lib/site'
import { Link, TopNav } from '@ui-kit.ai/components'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <TopNav className='gap-4'>
        <Link
          className='text-hi-contrast font-mono text-sm font-medium no-underline'
          href='/'
        >
          @ui-kit.ai
        </Link>
        <Link
          className='me-auto text-sm'
          href='/docs'
        >
          Documentation
        </Link>
        <div className='w-56 max-sm:hidden'>
          <SearchButton />
        </div>
        <div className='flex items-center'>
          <ButtonThemeEditorNav />
          <ThemeToggle />
          <Link
            className='ms-2 text-sm'
            href={GITHUB_URL}
            target='_blank'
          >
            GitHub
          </Link>
        </div>
      </TopNav>
      {children}
    </>
  )
}
