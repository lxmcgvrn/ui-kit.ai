import { IconBook, IconComponents, IconForms, IconPalette } from '@tabler/icons-react'
import { NavigationTree, NavigationTreeItem } from '@ui-kit.ai/components'

export default function NavigationTreeNested() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <NavigationTree
                aria-label='Pages'
                defaultExpandedKeys={['components', 'fields']}
                selectedRoute='#text-field'
            >
                <NavigationTreeItem
                    href='#docs'
                    icon={<IconBook />}
                    title='Docs'
                />
                <NavigationTreeItem
                    href='#components'
                    icon={<IconComponents />}
                    id='components'
                    title='Components'
                >
                    <NavigationTreeItem
                        icon={<IconForms />}
                        id='fields'
                        title='Fields'
                    >
                        <NavigationTreeItem
                            href='#select'
                            title='Select'
                        />
                        <NavigationTreeItem
                            href='#text-field'
                            title='TextField'
                        />
                    </NavigationTreeItem>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#theme'
                    icon={<IconPalette />}
                    title='Theme'
                />
            </NavigationTree>
        </div>
    )
}
