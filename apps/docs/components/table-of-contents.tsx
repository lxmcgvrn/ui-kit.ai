'use client'

import { Disclosure, DisclosureButton, DisclosurePanel, Link, ScrollArea } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { tv } from 'tailwind-variants'

const link = tv({
  base: 'block py-1 text-sm no-underline',
  variants: {
    depth: { 2: '', 3: 'ps-3' },
    isActive: { false: '', true: 'text-accent-12' },
  },
})

interface Heading {
  depth: 2 | 3
  id: string
  text: string
}

/** The contents in a sticky column beside the article, on wide screens. */
export function TableOfContentsDesktop() {
  return (
    <aside className='sticky top-22 hidden h-fit w-52 shrink-0 xl:block'>
      <ScrollArea className='max-h-[calc(100dvh-(--spacing(32)))]'>
        <p className='text-accent-12 mb-2 text-sm font-medium'>On this page</p>
        <TableOfContents />
      </ScrollArea>
    </aside>
  )
}

/** The contents as a toggle above the article, for screens with no side rail. */
export function TableOfContentsMobile() {
  return (
    <Disclosure className='mb-6 xl:hidden'>
      <DisclosureButton>On this page</DisclosureButton>
      <DisclosurePanel>
        <TableOfContents />
      </DisclosurePanel>
    </Disclosure>
  )
}

/** The page's headings, read from the DOM, with the one in view highlighted. */
function TableOfContents() {
  const pathname = usePathname()
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>()

  useEffect(() => {
    const elements = [...document.querySelectorAll<HTMLElement>('article :is(h2, h3)[id]')]
    setHeadings(elements.map((element) => ({ depth: element.tagName === 'H2' ? 2 : 3, id: element.id, text: element.textContent ?? '' })))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      // A heading counts as current while it sits in the top third.
      { rootMargin: '0px 0px -66% 0px' }
    )
    for (const element of elements) observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [pathname])

  if (headings.length === 0) return null

  return (
    <nav aria-label='On this page'>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id}>
            <Link
              className={link({ depth: heading.depth, isActive: heading.id === activeId })}
              href={`#${heading.id}`}
            >
              {heading.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
