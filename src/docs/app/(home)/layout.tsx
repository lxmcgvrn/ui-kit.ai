import type { ReactNode } from 'react'

import { Layout } from '@/components/layout'
import { SiteHeader } from '@/components/site-header'
import { Link } from '@ui-kit.ai/components'

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <Layout>
      <SiteHeader>
        <Link
          className='ms-2 text-sm'
          href='/docs'
        >
          Documentation
        </Link>
      </SiteHeader>
      {children}
    </Layout>
  )
}
