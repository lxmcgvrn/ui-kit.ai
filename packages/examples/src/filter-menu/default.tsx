'use client'

import {
  FieldGroup,
  FilterGroup,
  FilterGroupItem,
  FilterMenu,
  type FilterValue,
  Input,
  SearchField,
  SearchFieldClearButton,
} from '@ui-kit.ai/components'
import {
  LucideCircleDashed,
  LucideCircleX,
  LucideGlobe,
  LucidePackage,
  LucidePackageCheck,
  LucideSearch,
  LucideShoppingBag,
  LucideSmartphone,
  LucideStore,
  LucideTruck,
} from 'lucide-react'
import { useState } from 'react'

export default function FilterMenuDefault() {
  const [value, setValue] = useState<FilterValue[]>([])

  return (
    <div className='flex w-full flex-wrap items-center gap-2'>
      <FilterMenu
        onChange={setValue}
        value={value}
      >
        <FilterGroup
          icon={<LucidePackage />}
          id='status'
          textValue='Status'
        >
          <FilterGroupItem
            icon={<LucideCircleDashed />}
            id='processing'
          >
            Processing
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideTruck />}
            id='shipped'
          >
            Shipped
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucidePackageCheck />}
            id='delivered'
          >
            Delivered
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideCircleX />}
            id='cancelled'
          >
            Cancelled
          </FilterGroupItem>
        </FilterGroup>
        <FilterGroup
          icon={<LucideShoppingBag />}
          id='channel'
          textValue='Channel'
        >
          <FilterGroupItem
            icon={<LucideGlobe />}
            id='web'
          >
            Web
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideSmartphone />}
            id='mobile-app'
          >
            Mobile app
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideStore />}
            id='in-store'
          >
            In store
          </FilterGroupItem>
        </FilterGroup>
      </FilterMenu>
      <SearchField
        aria-label='Search orders'
        className='ml-auto w-56'
      >
        <FieldGroup>
          <Input
            icon={<LucideSearch />}
            isBorderless
            placeholder='Search orders...'
          />
          <SearchFieldClearButton />
        </FieldGroup>
      </SearchField>
    </div>
  )
}
