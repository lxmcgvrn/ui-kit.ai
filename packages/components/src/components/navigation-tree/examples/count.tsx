import {
    NavigationTree,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
} from '@ui-kit.ai/components'

export default function NavigationTreeCount() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <NavigationTree
                aria-label='Repository'
                selectedRoute='#issues'
            >
                <NavigationTreeItem
                    href='#code'
                    textValue='Code'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink>Code</NavigationTreeItemLink>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#issues'
                    textValue='Issues'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink>Issues</NavigationTreeItemLink>
                        <span className='px-1.5 text-xs'>12</span>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
                <NavigationTreeItem
                    href='#pull-requests'
                    textValue='Pull requests'
                >
                    <NavigationTreeItemContent>
                        <NavigationTreeItemLink>Pull requests</NavigationTreeItemLink>
                        <span className='px-1.5 text-xs'>3</span>
                    </NavigationTreeItemContent>
                </NavigationTreeItem>
            </NavigationTree>
        </div>
    )
}
