'use client'

import { Button, Menu, MenuItem, MenuSection, MenuSectionHeader, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { LucideCopy, LucideEllipsis, LucideHistory, LucideLink, LucidePencil, LucideTrash2, LucideUserPlus } from 'lucide-react'

export default function MenuComposition() {
  return (
    <MenuTrigger>
      <Button
        aria-label='Document actions'
        isIcon
        variant='secondary'
      >
        <LucideEllipsis />
      </Button>
      <Popover>
        <Menu>
          <MenuSection>
            <MenuSectionHeader>Document</MenuSectionHeader>
            <MenuItem icon={<LucidePencil />}>Rename</MenuItem>
            <MenuItem icon={<LucideCopy />}>Make a copy</MenuItem>
            <MenuItem
              description='Restore an earlier draft'
              icon={<LucideHistory />}
            >
              Version history
            </MenuItem>
          </MenuSection>
          <MenuSection>
            <MenuSectionHeader>Share</MenuSectionHeader>
            <MenuItem icon={<LucideLink />}>Copy link</MenuItem>
            <MenuItem
              description='Editors can change this document'
              icon={<LucideUserPlus />}
            >
              Invite editors
            </MenuItem>
          </MenuSection>
          <MenuItem
            icon={<LucideTrash2 />}
            intent='error'
          >
            Move to trash
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}
