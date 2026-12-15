'use client'

import type { ReactNode } from 'react'

import { createContext, useContext } from 'react'

import type { Page } from '../../lib/pages'

const PagesContext = createContext<Page[]>([])

/** Gives client components the pages, which only the server can read. */
export function PagesProvider({ children, pages }: { children: ReactNode; pages: Page[] }) {
    return <PagesContext.Provider value={pages}>{children}</PagesContext.Provider>
}

export const usePages = () => useContext(PagesContext)
