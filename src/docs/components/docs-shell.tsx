'use client'

import type { Page } from '@/lib/pages'
import type { ReactNode } from 'react'

import { SearchButton } from '@/components/search'
import { SidebarTree } from '@/components/sidebar-tree'
import { ButtonThemeEditorNav } from '@/components/theme-editor'
import { ThemeToggle } from '@/components/theme-toggle'
import { Toc } from '@/components/toc'
import { GITHUB_URL } from '@/lib/site'
import {
  Button,
  CardDescription,
  CardHeader,
  CardLink,
  CardTitle,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Heading,
  Link,
  TopNav,
} from '@ui-kit.ai/components'
import { LucideMenu, LucidePanelLeft } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { tv } from 'tailwind-variants'

const styles = tv({
  slots: {
    article: 'min-w-0 flex-1',
    columns: 'mx-auto flex w-full max-w-6xl gap-12 px-6 py-10',
    description: 'mb-10 text-lg',
    logo: 'text-hi-contrast me-auto font-mono text-sm font-medium no-underline',
    mobileToc: 'mb-6 xl:hidden',
    pager: 'mt-16 grid gap-3 sm:grid-cols-2',
    sidebar: 'border-default bg-base sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-3 border-e p-3 md:flex',
    sidebarRow: 'flex items-center gap-1',
    sidebarTree: 'min-h-0 flex-1 overflow-y-auto',
    toc: 'sticky top-10 hidden h-fit max-h-[calc(100dvh-5rem)] w-52 shrink-0 overflow-y-auto xl:block',
    tocTitle: 'text-hi-contrast mb-2 text-sm font-medium',
  },
})

const s = styles()

/** The sidebar, mobile nav, header, pager and contents around a docs page. */
export function DocsShell({ children, pages }: { children: ReactNode; pages: Page[] }) {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const index = pages.findIndex((page) => page.href === pathname)
  const page = index === -1 ? undefined : pages[index]

  return (
    <div className='flex min-h-dvh'>
      {isCollapsed ? (
        <Button
          aria-label='Expand sidebar'
          className='fixed top-3 left-3 z-40 max-md:hidden'
          isIcon
          onPress={() => {
            setIsCollapsed(false)
          }}
          variant='secondary'
        >
          <LucidePanelLeft />
        </Button>
      ) : (
        <aside className={s.sidebar()}>
          <div className={s.sidebarRow()}>
            <Logo />
            <ButtonThemeEditorNav />
            <Button
              aria-label='Collapse sidebar'
              isIcon
              onPress={() => {
                setIsCollapsed(true)
              }}
              variant='tertiary'
            >
              <LucidePanelLeft />
            </Button>
          </div>
          <SearchButton />
          <nav className={s.sidebarTree()}>
            <SidebarTree pages={pages} />
          </nav>
          <div className={s.sidebarRow()}>
            <Link
              className='me-auto text-sm'
              href={GITHUB_URL}
              target='_blank'
            >
              GitHub
            </Link>
            <ThemeToggle />
          </div>
        </aside>
      )}

      <div className='min-w-0 flex-1'>
        <TopNav className='gap-1 px-3 md:hidden'>
          <Logo />
          <ButtonThemeEditorNav />
          <ThemeToggle />
          {/* Keyed by URL, so following a link closes it. */}
          <DrawerTrigger key={pathname}>
            <Button
              aria-label='Open navigation'
              isIcon
              variant='tertiary'
            >
              <LucideMenu />
            </Button>
            <Drawer side='left'>
              <DrawerHeader>
                <DrawerTitle>Documentation</DrawerTitle>
                <DrawerCloseButton />
              </DrawerHeader>
              <DrawerContent className='flex flex-col gap-3'>
                <SearchButton />
                <SidebarTree pages={pages} />
              </DrawerContent>
            </Drawer>
          </DrawerTrigger>
        </TopNav>

        <div className={s.columns()}>
          <main className={s.article()}>
            {page == null ? null : (
              <header>
                <Heading level={1}>{page.title}</Heading>
                <p className={s.description()}>{page.description}</p>
              </header>
            )}
            <Disclosure className={s.mobileToc()}>
              <DisclosureButton>On this page</DisclosureButton>
              <DisclosurePanel>
                <Toc />
              </DisclosurePanel>
            </Disclosure>
            <article>{children}</article>
            <Pager
              next={page && pages[index + 1]}
              previous={page && pages[index - 1]}
            />
          </main>
          <aside className={s.toc()}>
            <p className={s.tocTitle()}>On this page</p>
            <Toc />
          </aside>
        </div>
      </div>
    </div>
  )
}

function Logo() {
  return (
    <Link
      className={s.logo()}
      href='/'
    >
      @ui-kit.ai
    </Link>
  )
}

/** Links to the pages either side of this one. */
function Pager({ next, previous }: { next?: Page; previous?: Page }) {
  return (
    <nav
      aria-label='Pagination'
      className={s.pager()}
    >
      {[previous, next].map((page, side) =>
        page == null ? (
          <span key={side} />
        ) : (
          <CardLink
            href={page.href}
            key={page.href}
          >
            <CardHeader className={side === 1 ? 'text-end' : undefined}>
              <CardDescription>{side === 0 ? 'Previous' : 'Next'}</CardDescription>
              <CardTitle>{page.title}</CardTitle>
            </CardHeader>
          </CardLink>
        )
      )}
    </nav>
  )
}
