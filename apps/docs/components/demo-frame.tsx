import type { ReactNode } from 'react'

/** Centers a demo on a plain ground. */
export function DemoFrame({ children }: { children: ReactNode }) {
  return <div className='flex min-h-56 items-center justify-center p-8'>{children}</div>
}
