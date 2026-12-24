import {
    NavigationTree,
    NavigationTreeHeader,
    NavigationTreeItem,
    NavigationTreeItemContent,
    NavigationTreeItemLink,
    NavigationTreeSection,
} from '@ui-kit.ai/components'

export default function NavigationTreeDefault() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <nav aria-label='Docs'>
                <NavigationTree
                    aria-label='Pages'
                    selectedRoute='#installation'
                >
                    <NavigationTreeSection>
                        <NavigationTreeHeader>Getting started</NavigationTreeHeader>
                        <NavigationTreeItem
                            href='#introduction'
                            textValue='Introduction'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>Introduction</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                        <NavigationTreeItem
                            href='#installation'
                            textValue='Installation'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>Installation</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                    </NavigationTreeSection>
                    <NavigationTreeSection>
                        <NavigationTreeHeader>Components</NavigationTreeHeader>
                        <NavigationTreeItem
                            href='#button'
                            textValue='Button'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>Button</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                        <NavigationTreeItem
                            href='#card'
                            textValue='Card'
                        >
                            <NavigationTreeItemContent>
                                <NavigationTreeItemLink>Card</NavigationTreeItemLink>
                            </NavigationTreeItemContent>
                        </NavigationTreeItem>
                    </NavigationTreeSection>
                </NavigationTree>
            </nav>
        </div>
    )
}
