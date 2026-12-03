'use client'

import { Pagination, PaginationNext, PaginationPages, PaginationPrevious, PaginationSummary } from '@ui-kit.ai/components'

export default function PaginationWithoutPageSize() {
  return (
    <Pagination
      className='justify-between gap-x-6'
      defaultPage={3}
      pageSize={25}
      total={240}
    >
      <PaginationSummary />
      <div className='flex items-center gap-1'>
        <PaginationPrevious />
        <PaginationPages />
        <PaginationNext />
      </div>
    </Pagination>
  )
}
