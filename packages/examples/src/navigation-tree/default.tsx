'use client'

import { NavigationTree, NavigationTreeItem, RouterProvider } from '@ui-kit.ai/components'
import {
  LucideBoxes,
  LucideFlame,
  LucideFlaskConical,
  LucideInbox,
  LucidePackage,
  LucidePalette,
  LucideSunrise,
  LucideUsers,
} from 'lucide-react'
import { useState } from 'react'

export default function NavigationTreeDefault() {
  // Stands in for your router, so the links move the current page here.
  const [route, setRoute] = useState('/glazes/celadon')

  return (
    <RouterProvider navigate={setRoute}>
      <nav
        aria-label='Studio'
        className='w-60'
      >
        <NavigationTree
          aria-label='Studio'
          defaultExpandedKeys={['studio', 'glazes', 'shop']}
          selectedRoute={route}
        >
          <NavigationTreeItem
            href='/today'
            icon={<LucideSunrise />}
            id='today'
            title='Today'
          />
          <NavigationTreeItem
            href='/messages'
            icon={<LucideInbox />}
            id='messages'
            slotRight='3'
            title='Messages'
          />
          <NavigationTreeItem
            id='studio'
            title='Studio'
            variant='category'
          >
            <NavigationTreeItem
              href='/classes'
              icon={<LucideUsers />}
              id='classes'
              title='Classes'
            />
            <NavigationTreeItem
              icon={<LucidePalette />}
              id='glazes'
              title='Glazes'
            >
              <NavigationTreeItem
                href='/glazes/celadon'
                icon={<LucideFlaskConical />}
                id='celadon'
                title='Celadon'
              />
              <NavigationTreeItem
                href='/glazes/tenmoku'
                icon={<LucideFlaskConical />}
                id='tenmoku'
                title='Tenmoku'
              />
              <NavigationTreeItem
                href='/glazes/shino'
                icon={<LucideFlaskConical />}
                id='shino'
                title='Shino'
              />
            </NavigationTreeItem>
            <NavigationTreeItem
              href='/kiln-log'
              icon={<LucideFlame />}
              id='kiln-log'
              title='Kiln log'
            />
          </NavigationTreeItem>
          <NavigationTreeItem
            id='shop'
            title='Shop'
            variant='category'
          >
            <NavigationTreeItem
              href='/orders'
              icon={<LucidePackage />}
              id='orders'
              title='Orders'
            />
            <NavigationTreeItem
              href='/stock'
              icon={<LucideBoxes />}
              id='stock'
              title='Stock'
            />
          </NavigationTreeItem>
        </NavigationTree>
      </nav>
    </RouterProvider>
  )
}
