/* -------------------------------------------------------------------------------------------------
 * Get page items
 * -----------------------------------------------------------------------------------------------*/

export interface GetPageItemsOptions {
  /** The current page, 1-based. Out of range counts as the nearest page. */
  page: number

  /** The number of pages in total. */
  pageCount: number

  /** The number of pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number
}

/** Lists the pages to show, with markers for the runs left out. */
export function getPageItems({ page, pageCount, siblingCount = 1 }: GetPageItemsOptions): PageItem[] {
  if (pageCount < 1) return []

  const siblings = Math.max(0, Math.floor(siblingCount))
  const current = Math.min(Math.max(Math.floor(page), 1), pageCount)
  const slots = siblings * 2 + FIXED_SLOTS

  if (pageCount <= slots) return range(1, pageCount)

  const hasStartGap = current - siblings > 3
  const hasEndGap = current + siblings < pageCount - 2
  const edgeCount = siblings * 2 + 3

  if (!hasStartGap) return [...range(1, edgeCount), 'ellipsis-end', pageCount]
  if (!hasEndGap) return [1, 'ellipsis-start', ...range(pageCount - edgeCount + 1, pageCount)]

  return [1, 'ellipsis-start', ...range(current - siblings, current + siblings), 'ellipsis-end', pageCount]
}

/** The first and last page, the current page, and two ellipses all take a slot. */
const FIXED_SLOTS = 5

function range(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/* -------------------------------------------------------------------------------------------------
 * Page item
 * -----------------------------------------------------------------------------------------------*/

/** A page number, or a marker for a run of pages left out at the start or the end. */
export type PageItem = 'ellipsis-end' | 'ellipsis-start' | number
