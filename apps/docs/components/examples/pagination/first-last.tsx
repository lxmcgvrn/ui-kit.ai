'use client'

import {
  Pagination,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPages,
  PaginationPrevious,
  PaginationSummary,
} from '@ui-kit.ai/components'
import { useState } from 'react'

export default function PaginationFirstLast() {
  const [page, setPage] = useState(1)

  return (
    <Pagination
      className='justify-between'
      onPageChange={setPage}
      page={page}
      total={500}
    >
      <PaginationSummary />
      <div className='flex items-center gap-1'>
        <PaginationFirst />
        <PaginationPrevious />
        <PaginationPages siblingCount={0} />
        <PaginationNext />
        <PaginationLast />
      </div>
    </Pagination>
  )
}
