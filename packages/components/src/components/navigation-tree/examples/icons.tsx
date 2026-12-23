import { IconBook, IconComponents, IconPalette } from '@tabler/icons-react'
import { NavigationTree, NavigationTreeItem } from '@ui-kit.ai/components'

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
                    icon={<IconBook />}
                    title='Docs'
                />
                <NavigationTreeItem
                    href='#components'
                    icon={<IconComponents />}
                    title='Components'
                />
                <NavigationTreeItem
                    href='#theme'
                    icon={<IconPalette />}
                    title='Theme'
                />
            </NavigationTree>
        </div>
    )
}
