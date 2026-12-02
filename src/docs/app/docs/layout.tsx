import type { ReactNode } from 'react'

import { DocsShell } from '@/components/docs-shell'
import { getPages } from '@/lib/pages'

export default function Layout({ children }: { children: ReactNode }) {
  return <DocsShell pages={getPages()}>{children}</DocsShell>
}
