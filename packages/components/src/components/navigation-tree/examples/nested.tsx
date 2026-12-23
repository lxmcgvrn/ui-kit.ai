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
                        <NavigationTreeItemLink>
                            <IconBook />
                            Docs
                        </NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#components'
                    id='components'
                    textValue='Components'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink>
                            <IconComponents />
                            Components
                        </NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                    <NavigationTreeItem
                        id='fields'
                        textValue='Fields'
                    >
                        <NavigationTreeItemContent>
                            <NavigationTreeItemLink>
                                <IconForms />
                                Fields
                            </NavigationTreeItemLink>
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
                        <NavigationTreeItemLink>
                            <IconPalette />
                            Theme
                        </NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
            </NavigationTree>
        </div>
    )
}
