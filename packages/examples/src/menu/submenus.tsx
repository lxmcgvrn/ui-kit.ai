'use client'

import { Button, Menu, MenuItem, MenuTrigger, Popover, SubmenuTrigger } from '@ui-kit.ai/components'
import {
  LucideArchive,
  LucideDownload,
  LucideEllipsis,
  LucideFileCode,
  LucideFileText,
  LucideFileType,
  LucideFolder,
  LucideFolderInput,
  LucidePencil,
} from 'lucide-react'

export default function MenuSubmenus() {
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
          <MenuItem icon={<LucidePencil />}>Rename</MenuItem>
          <SubmenuTrigger>
            <MenuItem icon={<LucideFolderInput />}>Move to</MenuItem>
            <Popover>
              <Menu>
                <MenuItem icon={<LucideFolder />}>Contracts</MenuItem>
                <MenuItem icon={<LucideFolder />}>Invoices</MenuItem>
                <MenuItem icon={<LucideArchive />}>Archive</MenuItem>
              </Menu>
            </Popover>
          </SubmenuTrigger>
          <SubmenuTrigger>
            <MenuItem icon={<LucideDownload />}>Download as</MenuItem>
            <Popover>
              <Menu>
                <MenuItem
                  description='Best for printing'
                  icon={<LucideFileText />}
                >
                  PDF
                </MenuItem>
                <MenuItem
                  description='Keeps comments and tracked changes'
                  icon={<LucideFileType />}
                >
                  Word document
                </MenuItem>
                <MenuItem
                  description='Plain text with headings'
                  icon={<LucideFileCode />}
                >
                  Markdown
                </MenuItem>
              </Menu>
            </Popover>
          </SubmenuTrigger>
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}
