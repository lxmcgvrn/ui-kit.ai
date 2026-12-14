import type { FilterValue } from '@ui-kit.ai/components'

/** The filter groups the URL can carry, by their `FilterGroup` id. */
const FILTER_IDS = ['state', 'kind', 'date']

/** Reads filters from the URL, each a comma-separated param: `state=failed,booked`. */
export function readFilterParams(params: URLSearchParams): FilterValue[] {
    return FILTER_IDS.flatMap((id) => {
        const value = params.get(id)
        return value == null || value === '' ? [] : [{ id, values: value.split(',') }]
    })
}

/** Writes filters to the URL, the way `readFilterParams` reads them. */
export function toFilterParams(filters: FilterValue[]) {
    return new URLSearchParams(
        filters
            .filter(({ values }) => values.length > 0)
            .map(({ id, values }) => [id, values.join(',')])
    )
}
