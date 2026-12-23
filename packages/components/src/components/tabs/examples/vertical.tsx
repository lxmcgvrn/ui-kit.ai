import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'

export default function TabsVertical() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Tabs
                className='text-sm'
                orientation='vertical'
            >
                <TabList
                    aria-label='About ui-kit.ai'
                    className='mr-4'
                >
                    <Tab id='overview'>Overview</Tab>
                    <Tab id='accessibility'>Accessibility</Tab>
                    <Tab id='theme'>Theme</Tab>
                </TabList>
                <TabPanel id='overview'>
                    ui-kit.ai has React components for building modern AI apps. It ships as one npm
                    package, with everything from buttons to chat, ready to use.
                </TabPanel>
                <TabPanel id='accessibility'>
                    The components are built on React Aria, so they work with a keyboard, touch and
                    a screen reader. A clear ring always shows keyboard focus.
                </TabPanel>
                <TabPanel id='theme'>
                    The colors come from a Tailwind CSS theme, which you can change in the theme
                    editor. Any theme you make works in light and dark mode.
                </TabPanel>
            </Tabs>
        </div>
    )
}
