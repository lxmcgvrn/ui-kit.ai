import type { ReactNode } from 'react'

import { MockApiGate } from '@/components/mock-api'

/** Centers a demo on a plain ground; waits for the mock API when asked. */
export function DemoFrame({
  children,
  mocks = false,
}: {
  children: ReactNode
  mocks?: boolean
}) {
  return (
    <div className='flex min-h-56 items-center justify-center p-8'>
      {mocks ? <MockApiGate>{children}</MockApiGate> : children}
    </div>
  )
}
