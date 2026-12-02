import type { ReactNode } from 'react'

import { DocsPage } from '@/components/docs-page'
import { Layout, LayoutBody, LayoutSidebar } from '@/components/layout'
import { SidebarNav } from '@/components/sidebar-nav'
import { SiteHeader } from '@/components/site-header'
import { getPages } from '@/lib/pages'

export default function DocsLayout({ children }: { children: ReactNode }) {
  const pages = getPages()

  return (
    <Layout>
      <SiteHeader />
      <LayoutBody>
        <LayoutSidebar>
          <SidebarNav pages={pages} />
        </LayoutSidebar>
        <DocsPage pages={pages}>{children}</DocsPage>
      </LayoutBody>
    </Layout>
  )
}
