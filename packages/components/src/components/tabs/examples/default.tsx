import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'

export default function TabsDefault() {
    return (
        <Tabs className='w-full'>
            <TabList
                aria-label='Project'
                className='mb-2'
            >
                <Tab id='overview'>Overview</Tab>
                <Tab id='activity'>Activity</Tab>
                <Tab id='settings'>Settings</Tab>
            </TabList>
            <TabPanel id='overview'>What the project is for, and who works on it.</TabPanel>
            <TabPanel id='activity'>Everything that changed this week.</TabPanel>
            <TabPanel id='settings'>Its name, and who can see it.</TabPanel>
        </Tabs>
    )
}
