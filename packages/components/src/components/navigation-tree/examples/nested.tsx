import { IconBook, IconComponents, IconForms, IconPalette } from '@tabler/icons-react'
import {
    NavigationTree,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
} from '@ui-kit.ai/components'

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
                    textValue='Docs'
                >
                    <NavigationTreeItemContent>
                        <IconBook />
                        <NavigationTreeItemLink>Docs</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#components'
                    id='components'
                    textValue='Components'
                >
                    <NavigationTreeItemContent>
                        <IconComponents />
                        <NavigationTreeItemLink>Components</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                    <NavigationTreeItem
                        id='fields'
                        textValue='Fields'
                    >
                        <NavigationTreeItemContent>
                            <IconForms />
                            <NavigationTreeItemLink>Fields</NavigationTreeItemLink>
                        </NavigationTreeItemContent>
                        <NavigationTreeItem
                            href='#select'
                            textValue='Select'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>Select</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                        <NavigationTreeItem
                            href='#text-field'
                            textValue='TextField'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>TextField</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                    </NavigationTreeItem>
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
