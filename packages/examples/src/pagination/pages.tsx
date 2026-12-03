'use client'

import { Pagination, PaginationNext, PaginationPages, PaginationPrevious, PaginationSummary } from '@ui-kit.ai/components'
import { useState } from 'react'

export default function PaginationPagesDemo() {
  const [page, setPage] = useState(5)

  return (
    <Pagination
      className='justify-between'
      onPageChange={setPage}
      page={page}
      total={200}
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
