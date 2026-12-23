import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'

export default function TabsDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Tabs className='text-sm'>
                <TabList
                    aria-label='About ui-kit.ai'
                    className='mb-2'
                >
                    <Tab id='overview'>Overview</Tab>
                    <Tab id='accessibility'>Accessibility</Tab>
                    <Tab id='theme'>Theme</Tab>
                </TabList>
                <TabPanel id='overview'>
                    ui-kit.ai is a React component library for building rich AI apps. It comes as a
                    single npm package, with everything from buttons and forms to tables and chat,
                    ready to use.
                </TabPanel>
                <TabPanel id='accessibility'>
                    The interactive components are built with React Aria, so they work well with a
                    keyboard, a mouse, a touchscreen and a screen reader. A clear ring shows
                    keyboard focus.
                </TabPanel>
                <TabPanel id='theme'>
                    The colors come from a Tailwind CSS theme, which you can customize in the theme
                    editor. Any theme you make comes with a light and a dark mode, with no extra
                    work.
                </TabPanel>
            </Tabs>
        </div>
    )
}
