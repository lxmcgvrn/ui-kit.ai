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

type Direction = 'next' | 'previous'

interface Neighbors {
  next?: Page
  page?: Page
  previous?: Page
}

const DIRECTION_LABELS: Record<Direction, string> = { next: 'Next', previous: 'Previous' }

const pagerHeaderStyles = tv({
  variants: {
    direction: {
      next: 'text-end',
      previous: '',
    },
  },
})

/** The sidebar, mobile nav, header, pager and contents around a docs page. */
export function DocsShell({ children, pages }: { children: ReactNode; pages: Page[] }) {
  const { next, page, previous } = findNeighbors(pages, usePathname())
  const [isCollapsed, setIsCollapsed] = useState(false)

  const collapse = () => {
    setIsCollapsed(true)
  }

  const expand = () => {
    setIsCollapsed(false)
  }

  return (
    <div className='flex min-h-dvh'>
      <Sidebar
        isCollapsed={isCollapsed}
        onCollapse={collapse}
        onExpand={expand}
        pages={pages}
      />

      <div className='min-w-0 flex-1'>
        <MobileNav pages={pages} />
        <Content
          next={next}
          page={page}
          previous={previous}
        >
          {children}
        </Content>
      </div>
    </div>
  )
}

/** The page's article, between its header and its pager, beside the contents. */
function Content({ children, next, page, previous }: Neighbors & { children: ReactNode }) {
  return (
    <div className='mx-auto flex w-full max-w-6xl gap-12 px-6 py-10'>
      <main className='min-w-0 flex-1'>
        <PageHeader page={page} />
        <MobileToc />
        <article>{children}</article>
        <Pager
          next={next}
          previous={previous}
        />
      </main>
      <TocRail />
    </div>
  )
}

/** Brings back the collapsed sidebar; phones use the drawer instead. */
function ExpandSidebarButton({ onPress }: { onPress: () => void }) {
  return (
    <Button
      aria-label='Expand sidebar'
      className='fixed top-3 left-3 z-40 max-md:hidden'
      isIcon
      onPress={onPress}
      variant='secondary'
    >
      <LucidePanelLeft />
    </Button>
  )
}

/** The pages either side of the docs page at `pathname`, if any. */
function findNeighbors(pages: Page[], pathname: string): Neighbors {
  const index = pages.findIndex((page) => page.href === pathname)

  return index === -1 ? {} : { next: pages[index + 1], page: pages[index], previous: pages[index - 1] }
}

function Logo() {
  return (
    <Link
      className='text-hi-contrast me-auto font-mono text-sm font-medium no-underline'
      href='/'
    >
      @ui-kit.ai
    </Link>
  )
}

/** The top bar on phones: logo, theme controls and the navigation drawer. */
function MobileNav({ pages }: { pages: Page[] }) {
  return (
    <TopNav className='gap-1 px-3 md:hidden'>
      <Logo />
      <ButtonThemeEditorNav />
      <ThemeToggle />
      {/* Keyed by URL, so following a link closes it. */}
      <NavigationDrawer
        key={usePathname()}
        pages={pages}
      />
    </TopNav>
  )
}

/** The contents as a toggle above the article, for screens with no side rail. */
function MobileToc() {
  return (
    <Disclosure className='mb-6 xl:hidden'>
      <DisclosureButton>On this page</DisclosureButton>
      <DisclosurePanel>
        <Toc />
      </DisclosurePanel>
    </Disclosure>
  )
}

/** The sidebar's contents in a drawer that slides in from the left. */
function NavigationDrawer({ pages }: { pages: Page[] }) {
  return (
    <DrawerTrigger>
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
  )
}

/** The page's title and description; nothing on a URL that is not a page. */
function PageHeader({ page }: { page?: Page }) {
  if (page == null) return null

  return (
    <header>
      <Heading level={1}>{page.title}</Heading>
      <p className='mb-10 text-lg'>{page.description}</p>
    </header>
  )
}

/** Links to the pages either side of this one. */
function Pager({ next, previous }: { next?: Page; previous?: Page }) {
  return (
    <nav
      aria-label='Pagination'
      className='mt-16 grid gap-3 sm:grid-cols-2'
    >
      {previous == null ? (
        <div />
      ) : (
        <PagerLink
          direction='previous'
          page={previous}
        />
      )}
      {next == null ? (
        <div />
      ) : (
        <PagerLink
          direction='next'
          page={next}
        />
      )}
    </nav>
  )
}

/** A card linking to the page before or after this one. */
function PagerLink({ direction, page }: { direction: Direction; page: Page }) {
  return (
    <CardLink href={page.href}>
      <CardHeader className={pagerHeaderStyles({ direction })}>
        <CardDescription>{DIRECTION_LABELS[direction]}</CardDescription>
        <CardTitle>{page.title}</CardTitle>
      </CardHeader>
    </CardLink>
  )
}

/** The sidebar on desktop, or the button that brings it back once collapsed. */
function Sidebar({
  isCollapsed,
  onCollapse,
  onExpand,
  pages,
}: {
  isCollapsed: boolean
  onCollapse: () => void
  onExpand: () => void
  pages: Page[]
}) {
  if (isCollapsed) return <ExpandSidebarButton onPress={onExpand} />

  return (
    <SidebarPanel
      onCollapse={onCollapse}
      pages={pages}
    />
  )
}

/** GitHub and the theme toggle, along the bottom of the sidebar. */
function SidebarFooter() {
  return (
    <div className='flex items-center gap-1'>
      <Link
        className='me-auto text-sm'
        href={GITHUB_URL}
        target='_blank'
      >
        GitHub
      </Link>
      <ThemeToggle />
    </div>
  )
}

/** The logo, theme editor and the button that collapses the sidebar. */
function SidebarHeader({ onCollapse }: { onCollapse: () => void }) {
  return (
    <div className='flex items-center gap-1'>
      <Logo />
      <ButtonThemeEditorNav />
      <Button
        aria-label='Collapse sidebar'
        isIcon
        onPress={onCollapse}
        variant='tertiary'
      >
        <LucidePanelLeft />
      </Button>
    </div>
  )
}

/** The sticky column: header, search, the page tree and the footer. */
function SidebarPanel({ onCollapse, pages }: { onCollapse: () => void; pages: Page[] }) {
  return (
    <aside className='border-default bg-base sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-3 border-e p-3 md:flex'>
      <SidebarHeader onCollapse={onCollapse} />
      <SearchButton />
      <nav className='min-h-0 flex-1 overflow-y-auto'>
        <SidebarTree pages={pages} />
      </nav>
      <SidebarFooter />
    </aside>
  )
}

/** The contents in a sticky rail beside the article, on wide screens. */
function TocRail() {
  return (
    <aside className='sticky top-10 hidden h-fit max-h-[calc(100dvh-5rem)] w-52 shrink-0 overflow-y-auto xl:block'>
      <p className='text-hi-contrast mb-2 text-sm font-medium'>On this page</p>
      <Toc />
    </aside>
  )
}
