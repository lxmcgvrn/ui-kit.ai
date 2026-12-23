import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'

export default function TabsVertical() {
    return (
        <Tabs orientation='vertical'>
            <TabList
                aria-label='Project'
                className='mr-4'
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
