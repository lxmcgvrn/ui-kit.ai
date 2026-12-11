'use client'

import {
  Button,
  Card,
  CodeInline,
  FieldGroup,
  Input,
  ListBox,
  ListBoxItem,
  SearchField,
  TagGroup,
  TagGroupItem,
  TagList,
  ToggleButton,
} from '@ui-kit.ai/components'
import {
  LucideBanknote,
  LucideCircleCheck,
  LucideDownload,
  LucideInbox,
  LucideLandmark,
  LucideListFilter,
  LucideSearch,
  LucideSend,
  LucideShare,
  LucideStar,
  LucideTrash2,
  LucideUndo2,
  LucideX,
} from 'lucide-react'

const SURFACES = [
  { className: 'bg-neutral-3 dark:bg-neutral-1', name: 'the page' },
  { className: 'bg-neutral-2', name: 'a card' },
] as const

type Surface = (typeof SURFACES)[number]

/** The same controls on both backgrounds, to compare their fills. */
export default function ThemingSurfaces() {
  return (
    <div className='grid w-full gap-3 sm:grid-cols-2'>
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
        <CodeInline className='self-start text-sm'>{surface.className}</CodeInline>
        <Toolbar surface={surface} />
        <div className='grid grid-cols-2 gap-3'>
          <Ledgers surface={surface} />
          <Actions />
        </div>
        <Tags surface={surface} />
      </div>
    </Card>
  )
}
SurfaceCard.displayName = 'SurfaceCard'

function Tags({ surface }: { surface: Surface }) {
  return (
    <TagGroup
      aria-label={`Status on ${surface.name}`}
      selectionMode='multiple'
    >
      <TagList>
        <TagGroupItem id='draft'>Draft</TagGroupItem>
        <TagGroupItem
          id='paid'
          intent='success'
          slotLeft={<LucideCircleCheck />}
        >
          Paid
        </TagGroupItem>
      </TagList>
    </TagGroup>
  )
}
Tags.displayName = 'Tags'

/** A field and two icon buttons, one of them on, so both fills show at rest. */
function Toolbar({ surface }: { surface: Surface }) {
  return (
    <div className='flex gap-2'>
      <SearchField aria-label={`Search ledgers on ${surface.name}`}>
        <FieldGroup>
          <Input
            icon={<LucideSearch />}
            isBorderless
            placeholder='Search'
          />
        </FieldGroup>
      </SearchField>
      <Button
        aria-label='Filter'
        isIcon
        variant='secondary'
      >
        <LucideListFilter />
      </Button>
      <ToggleButton
        aria-label='Starred'
        defaultSelected
        isIcon
      >
        <LucideStar />
      </ToggleButton>
    </div>
  )
}
Toolbar.displayName = 'Toolbar'

function Ledgers({ surface }: { surface: Surface }) {
  return (
    <ListBox
      aria-label={`Ledgers on ${surface.name}`}
      defaultSelectedKeys={['receivables']}
      disabledKeys={['tax']}
      selectionMode='single'
    >
      <ListBoxItem
        icon={<LucideSend />}
        id='payables'
      >
        Payables
      </ListBoxItem>
      <ListBoxItem
        icon={<LucideInbox />}
        id='receivables'
      >
        Receivables
      </ListBoxItem>
      <ListBoxItem
        icon={<LucideBanknote />}
        id='payroll'
      >
        Payroll
      </ListBoxItem>
      <ListBoxItem
        icon={<LucideLandmark />}
        id='tax'
      >
        Tax
      </ListBoxItem>
      <ListBoxItem
        icon={<LucideX />}
        id='void'
        intent='error'
      >
        Void batch
      </ListBoxItem>
    </ListBox>
  )
}
Ledgers.displayName = 'Ledgers'

/** A filled and a clear button, neutral and destructive. */
function Actions() {
  return (
    <div className='flex flex-col gap-2'>
      <Button
        slotLeft={<LucideDownload />}
        variant='secondary'
      >
        Export
      </Button>
      <Button
        slotLeft={<LucideShare />}
        variant='tertiary'
      >
        Share
      </Button>
      <Button
        intent='error'
        slotLeft={<LucideUndo2 />}
        variant='secondary'
      >
        Reverse
      </Button>
      <Button
        intent='error'
        slotLeft={<LucideTrash2 />}
        variant='tertiary'
      >
        Delete
      </Button>
    </div>
  )
}
Actions.displayName = 'Actions'
