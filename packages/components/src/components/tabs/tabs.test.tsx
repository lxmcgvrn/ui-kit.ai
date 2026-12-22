import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Tab, TabList, TabPanel, Tabs } from './tabs'

const children = (
    <>
        <TabList aria-label='Package'>
            <Tab id='readme'>Readme</Tab>
            <Tab id='versions'>Versions</Tab>
            <Tab
                id='files'
                isDisabled
            >
                Files
            </Tab>
        </TabList>
        <TabPanel id='readme'>Paperkite</TabPanel>
        <TabPanel id='versions'>1.0.0</TabPanel>
        <TabPanel id='files'>index.js</TabPanel>
    </>
)

test("shows the panel of its first tab, then of the tab that's pressed", async () => {
    const onSelectionChange = vi.fn()
    const screen = await render(<Tabs onSelectionChange={onSelectionChange}>{children}</Tabs>)
    await expect
        .element(screen.getByRole('tabpanel', { name: 'Readme' }))
        .toHaveTextContent('Paperkite')

    await screen.getByRole('tab', { name: 'Versions' }).click()

    await expect
        .element(screen.getByRole('tab', { name: 'Versions' }))
        .toHaveAttribute('aria-selected', 'true')
    await expect
        .element(screen.getByRole('tabpanel', { name: 'Versions' }))
        .toHaveTextContent('1.0.0')
    await expect.element(screen.getByText('Paperkite')).not.toBeInTheDocument()
    expect(onSelectionChange).toHaveBeenLastCalledWith('versions')
})

test.each([
    { key: '{ArrowRight}', orientation: 'horizontal' },
    { key: '{ArrowDown}', orientation: 'vertical' },
] as const)('moves between tabs with $key when $orientation', async ({ key, orientation }) => {
    const screen = await render(<Tabs orientation={orientation}>{children}</Tabs>)

    await userEvent.tab()
    await userEvent.keyboard(key)

    await expect.element(screen.getByRole('tab', { name: 'Versions' })).toHaveFocus()
    await expect.element(screen.getByRole('tabpanel', { name: 'Versions' })).toBeVisible()
})

test('starts on its `defaultSelectedKey`', async () => {
    const screen = await render(<Tabs defaultSelectedKey='versions'>{children}</Tabs>)

    await expect.element(screen.getByRole('tabpanel', { name: 'Versions' })).toBeVisible()
})

test("can't switch to a disabled tab", async () => {
    const screen = await render(<Tabs>{children}</Tabs>)

    await screen.getByRole('tab', { name: 'Files' }).click({ force: true })

    await expect.element(screen.getByRole('tabpanel', { name: 'Readme' })).toBeVisible()
})

test("gives each part's render props to `className`", async () => {
    const screen = await render(
        <Tabs
            className={({ orientation }) => `tabs-${orientation}`}
            data-testid='tabs'
        >
            <TabList
                aria-label='Package'
                className={({ orientation }) => `list-${orientation}`}
            >
                <Tab
                    className={({ isSelected }) => (isSelected ? 'on' : 'off')}
                    id='readme'
                >
                    Readme
                </Tab>
            </TabList>
            <TabPanel
                className={({ isFocused }) => (isFocused ? 'on' : 'off')}
                id='readme'
            >
                Paperkite
            </TabPanel>
        </Tabs>
    )

    await expect.element(screen.getByTestId('tabs')).toHaveClass('tabs-horizontal')
    await expect.element(screen.getByRole('tablist')).toHaveClass('list-horizontal')
    await expect.element(screen.getByRole('tab')).toHaveClass('on')

    await userEvent.tab()
    await userEvent.tab()

    await expect.element(screen.getByRole('tabpanel')).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <Tabs
            className={className.tabs}
            data-testid='tabs'
        >
            <TabList
                aria-label='Package'
                className={className.list}
            >
                <Tab
                    className={className.tab}
                    id='readme'
                >
                    Readme
                </Tab>
            </TabList>
            <TabPanel
                className={className.panel}
                id='readme'
            >
                Paperkite
            </TabPanel>
        </Tabs>
    )
    const screen = await render(parts())
    const tabs = screen.getByTestId('tabs')
    const list = screen.getByRole('tablist')
    const tab = screen.getByRole('tab')
    const panel = screen.getByRole('tabpanel')
    await expect.element(tabs).toHaveClass('flex')
    await expect.element(list).toHaveClass('max-w-full')
    await expect.element(tab).toHaveClass('px-5')
    await expect.element(panel).toHaveClass('rounded-sm')

    await screen.rerender(
        parts({ list: 'max-w-sm', panel: 'rounded-lg', tab: 'px-8', tabs: 'grid' })
    )

    await expect.element(tabs).toHaveClass('grid')
    await expect.element(tabs).not.toHaveClass('flex')
    await expect.element(list).toHaveClass('max-w-sm')
    await expect.element(list).not.toHaveClass('max-w-full')
    await expect.element(tab).toHaveClass('px-8')
    await expect.element(tab).not.toHaveClass('px-5')
    await expect.element(panel).toHaveClass('rounded-lg')
    await expect.element(panel).not.toHaveClass('rounded-sm')
})

test('gives refs to each of its parts', async () => {
    const tabs = createRef<HTMLDivElement>()
    const list = createRef<HTMLDivElement>()
    const tab = createRef<HTMLDivElement>()
    const panel = createRef<HTMLDivElement>()

    const screen = await render(
        <Tabs
            data-testid='tabs'
            ref={tabs}
        >
            <TabList
                aria-label='Package'
                ref={list}
            >
                <Tab
                    id='readme'
                    ref={tab}
                >
                    Readme
                </Tab>
            </TabList>
            <TabPanel
                id='readme'
                ref={panel}
            >
                Paperkite
            </TabPanel>
        </Tabs>
    )

    expect(tabs.current).toBe(screen.getByTestId('tabs').element())
    expect(list.current).toBe(screen.getByRole('tablist').element())
    expect(tab.current).toBe(screen.getByRole('tab').element())
    expect(panel.current).toBe(screen.getByRole('tabpanel').element())
})
