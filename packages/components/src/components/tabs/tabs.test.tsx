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

test("gives each part's state to a `className` that is a function", async () => {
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
    await expect.element(screen.getByRole('tabpanel')).toHaveClass('off')
})

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <Tabs
            className='grid'
            data-testid='tabs'
        >
            <TabList
                aria-label='Package'
                className='max-w-sm'
            >
                <Tab id='readme'>Readme</Tab>
            </TabList>
            <TabPanel
                className='rounded-lg'
                id='readme'
            >
                Paperkite
            </TabPanel>
        </Tabs>
    )

    await expect.element(screen.getByTestId('tabs')).toHaveClass('grid')
    await expect.element(screen.getByTestId('tabs')).not.toHaveClass('flex')
    await expect.element(screen.getByRole('tablist')).toHaveClass('max-w-sm')
    await expect.element(screen.getByRole('tablist')).not.toHaveClass('max-w-full')
    await expect.element(screen.getByRole('tabpanel')).toHaveClass('rounded-lg')
    await expect.element(screen.getByRole('tabpanel')).not.toHaveClass('rounded-sm')
})

test('gives refs to each of its parts', async () => {
    const tabs = createRef<HTMLDivElement>()
    const list = createRef<HTMLDivElement>()
    const tab = createRef<HTMLDivElement>()
    const panel = createRef<HTMLDivElement>()

    await render(
        <Tabs ref={tabs}>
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

    expect(tabs.current?.tagName).toBe('DIV')
    expect(list.current?.tagName).toBe('DIV')
    expect(tab.current?.tagName).toBe('DIV')
    expect(panel.current?.tagName).toBe('DIV')
})
