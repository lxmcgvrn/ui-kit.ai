import { NavigationTree, NavigationTreeItem } from '@ui-kit.ai/components'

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
                    title='Code'
                />
                <NavigationTreeItem
                    count={12}
                    href='#issues'
                    title='Issues'
                />
                <NavigationTreeItem
                    count={3}
                    href='#pull-requests'
                    title='Pull requests'
                />
            </NavigationTree>
        </div>
    )
}
