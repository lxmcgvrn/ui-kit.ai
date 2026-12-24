import { IconBook, IconComponents, IconPalette } from '@tabler/icons-react'
import {
    NavigationTree,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
} from '@ui-kit.ai/components'

export default function NavigationTreeIcons() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <NavigationTree
                aria-label='Pages'
                selectedRoute='#docs'
            >
                <NavigationTreeItem
                    href='#docs'
                    textValue='Docs'
                >
                    <NavigationTreeItemContent>
                        <IconBook />
                        <NavigationTreeItemLink>Docs</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#components'
                    textValue='Components'
                >
                    <NavigationTreeItemContent>
                        <IconComponents />
                        <NavigationTreeItemLink>Components</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#theme'
                    textValue='Theme'
                >
                    <NavigationTreeItemContent>
                        <IconPalette />
                        <NavigationTreeItemLink>Theme</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
            </NavigationTree>
        </div>
    )
}
