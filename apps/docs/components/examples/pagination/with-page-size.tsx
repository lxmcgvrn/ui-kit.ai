'use client'

import {
  Pagination,
  PaginationNext,
  PaginationPages,
  PaginationPageSize,
  PaginationPrevious,
  PaginationSummary,
} from '@ui-kit.ai/components'

export default function PaginationWithPageSize() {
  return (
    <Pagination
      className='justify-between gap-x-6'
      defaultPage={3}
      total={240}
    >
      <PaginationPageSize />
      <PaginationSummary />
      <div className='flex items-center gap-1'>
        <PaginationPrevious />
        <PaginationPages />
        <PaginationNext />
      </div>
    </Pagination>
  )
}
