export const i18n = {
    form: {
        required: 'Required',
    },
    pagination: {
        first: 'First page',
        label: 'Pagination',
        last: 'Last page',
        loading: 'Loading…',
        next: 'Next page',
        page: (page: string) => `Page ${page}`,
        pageSize: 'Rows per page',
        previous: 'Previous page',
        summary: (start: string, end: string, total: string) => `${start}-${end} of ${total}`,
        summaryEmpty: (total: string) => `0 of ${total}`,
    },
}
