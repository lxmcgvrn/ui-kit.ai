import { NavigationTree, NavigationTreeItem } from '@ui-kit.ai/components'

export default function NavigationTreeDefault() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <nav aria-label='Docs'>
                <NavigationTree
                    aria-label='Pages'
                    defaultExpandedKeys={['getting-started', 'components']}
                    selectedRoute='#installation'
                >
                    <NavigationTreeItem
                        id='getting-started'
                        title='Getting started'
                        variant='category'
                    >
                        <NavigationTreeItem
                            href='#introduction'
                            title='Introduction'
                        />
                        <NavigationTreeItem
                            href='#installation'
                            title='Installation'
                        />
                    </NavigationTreeItem>
                    <NavigationTreeItem
                        id='components'
                        title='Components'
                        variant='category'
                    >
                        <NavigationTreeItem
                            href='#button'
                            title='Button'
                        />
                        <NavigationTreeItem
                            href='#card'
                            title='Card'
                        />
                    </NavigationTreeItem>
                </NavigationTree>
            </nav>
        </div>
    )
}
