"use client";

import type { ReactNode } from "react";

import { createContext, useContext } from "react";

import type { Page } from "../../lib/pages";

/** What client components need of a page, which the server sends with every page. */
type PageLink = Pick<Page, "descriptionText" | "href" | "slug" | "title">;

const PagesContext = createContext<PageLink[]>([]);

/** Gives client components the pages, which only the server can read. */
export function PagesProvider({
  children,
  pages,
}: {
  children: ReactNode;
  pages: PageLink[];
}) {
  return (
    <PagesContext.Provider value={pages}>{children}</PagesContext.Provider>
  );
}

export const usePages = () => useContext(PagesContext);
