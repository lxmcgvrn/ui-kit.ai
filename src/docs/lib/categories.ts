/** Component categories, in sidebar order; each component page names one. */
export const CATEGORIES = [
  { id: 'actions', label: 'Actions' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'selection', label: 'Selection' },
  { id: 'forms', label: 'Forms' },
  { id: 'collections', label: 'Collections' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'content', label: 'Content & layout' },
] as const

export type Category = (typeof CATEGORIES)[number]['id']

/** The label for a category id, as the sidebar shows it. */
export function categoryLabel(category: Category): string {
  return CATEGORIES.find(({ id }) => id === category)?.label ?? category
}

export function isCategory(value: unknown): value is Category {
  return CATEGORIES.some(({ id }) => id === value)
}
