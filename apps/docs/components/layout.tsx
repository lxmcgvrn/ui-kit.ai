import type { ComponentProps } from 'react'

import { ScrollArea, TopNav } from '@ui-kit.ai/components'
import { twMerge } from 'tailwind-merge'

/** The page frame: the header on top, the body below. */
export function Layout({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={twMerge('flex min-h-dvh flex-col', className)}
    />
  )
}

/** Everything under the header: the sidebar beside the page. */
export function LayoutBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={twMerge('flex flex-1', className)}
    />
  )
}

/** The sticky bar across the top of the page. */
export function LayoutHeader({ className, ...props }: ComponentProps<typeof TopNav>) {
  return (
    <TopNav
      {...props}
      className={twMerge('gap-2', className)}
    />
  )
}

/** The article column, held to 640px for a comfortable line length. */
export function LayoutMain({ className, ...props }: ComponentProps<'main'>) {
  return (
    <main
      {...props}
      className={twMerge('w-full max-w-160 min-w-0', className)}
    />
  )
}

/** Centers the article and its rail in the space beside the sidebar. */
export function LayoutPage({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={twMerge('flex min-w-0 flex-1 justify-center gap-12 px-6 py-10', className)}
    />
  )
}

/** A sticky column under the header, shown from the `md` breakpoint up. */
export function LayoutSidebar({ children, className, ...props }: ComponentProps<'aside'>) {
  return (
    <aside
      {...props}
      className={twMerge(
        'bg-neutral-3 dark:bg-neutral-1 sticky top-12 hidden h-[calc(100dvh-(--spacing(12)))] w-64 shrink-0 md:block',
        className
      )}
    >
      <ScrollArea
        className='h-full p-3'
        showShims
      >
        {children}
      </ScrollArea>
    </aside>
  )
}
