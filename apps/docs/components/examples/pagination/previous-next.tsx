'use client'

import { Pagination, PaginationNext, PaginationPrevious, PaginationSummary } from '@ui-kit.ai/components'
import { useState } from 'react'

export default function PaginationPreviousNext() {
  const [page, setPage] = useState(1)

  return (
    <Pagination
      onPageChange={setPage}
      page={page}
      total={100}
    >
      <PaginationSummary />
      <PaginationPrevious />
      <PaginationNext />
    </Pagination>
  )
}
