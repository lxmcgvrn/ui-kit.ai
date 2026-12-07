'use client'

import { Button, Card, FieldGroup, Input, ListBox, ListBoxItem, SearchField, Tag } from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'

const SURFACES = [
  { className: 'bg-surface-1', name: 'Surface 1', use: 'The page' },
  { className: 'bg-surface-2', name: 'Surface 2', use: 'A card' },
  { className: 'bg-surface-3', name: 'Surface 3', use: 'An inset panel' },
  { className: 'bg-surface-4', name: 'Surface 4', use: 'An overlay' },
] as const

type Surface = (typeof SURFACES)[number]

export default function ThemingSurfaces() {
  return (
    <div className='grid w-full grid-cols-2 gap-3 md:grid-cols-4'>
      {SURFACES.map((surface) => (
        <SurfaceCard
          key={surface.name}
          surface={surface}
        />
      ))}
    </div>
  )
}

function SurfaceCard({ surface }: { surface: Surface }) {
  return (
    <Card className={surface.className}>
      <div className='flex flex-col gap-3 p-3'>
        <div>
          <p className='text-accent-12 text-sm font-medium'>{surface.name}</p>
          <p className='text-neutral-10 text-xs'>{surface.use}</p>
        </div>
        <SearchField aria-label={`Search ledgers on ${surface.name}`}>
          <FieldGroup>
            <Input
              icon={<LucideSearch />}
              isBorderless
              placeholder='Search'
            />
          </FieldGroup>
        </SearchField>
        <ListBox
          aria-label={`Ledgers on ${surface.name}`}
          defaultSelectedKeys={['receivables']}
          selectionMode='single'
        >
          <ListBoxItem id='payables'>Payables</ListBoxItem>
          <ListBoxItem id='receivables'>Receivables</ListBoxItem>
          <ListBoxItem
            id='void'
            intent='error'
          >
            Void batch
          </ListBoxItem>
        </ListBox>
        <div className='flex flex-wrap items-center gap-2'>
          <Button variant='secondary'>Export</Button>
          <Tag variant='tinted'>Draft</Tag>
        </div>
      </div>
    </Card>
  )
}
SurfaceCard.displayName = 'SurfaceCard'
