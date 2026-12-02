'use client'

import type { Page } from '@/lib/pages'
import type { ReactNode } from 'react'

import { LayoutMain, LayoutPage } from '@/components/layout'
import { TableOfContentsDesktop, TableOfContentsMobile } from '@/components/table-of-contents'
import { CardDescription, CardHeader, CardLink, CardTitle, Heading } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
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

/** A docs page: its header, article and pager, beside the contents. */
export function DocsPage({ children, pages }: { children: ReactNode; pages: Page[] }) {
  const { next, page, previous } = findNeighbors(pages, usePathname())

  return (
    <LayoutPage>
      <LayoutMain>
        <PageHeader page={page} />
        <TableOfContentsMobile />
        <article>{children}</article>
        <Pager
          next={next}
          previous={previous}
        />
      </LayoutMain>
      <TableOfContentsDesktop />
    </LayoutPage>
  )
}

/** The pages either side of the docs page at `pathname`, if any. */
function findNeighbors(pages: Page[], pathname: string): Neighbors {
  const index = pages.findIndex((page) => page.href === pathname)

  return index === -1 ? {} : { next: pages[index + 1], page: pages[index], previous: pages[index - 1] }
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
