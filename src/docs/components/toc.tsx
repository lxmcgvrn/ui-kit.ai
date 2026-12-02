'use client'

import { Link } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { tv } from 'tailwind-variants'

const link = tv({
  base: 'block py-1 text-sm no-underline',
  variants: {
    depth: { 2: '', 3: 'ps-3' },
    isActive: { false: '', true: 'text-hi-contrast' },
  },
})

interface Heading {
  depth: 2 | 3
  id: string
  text: string
}

/** The page's headings, read from the DOM, with the one in view highlighted. */
export function Toc() {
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
      <p className='text-hi-contrast mb-2 text-sm font-medium'>On this page</p>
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
