import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'

export default function TabsManyTabs() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Tabs className='w-80'>
                <TabList
                    aria-label='Project'
                    className='mb-2'
                >
                    <Tab id='overview'>Overview</Tab>
                    <Tab id='activity'>Activity</Tab>
                    <Tab id='members'>Members</Tab>
                    <Tab id='billing'>Billing</Tab>
                    <Tab id='settings'>Settings</Tab>
                </TabList>
                <TabPanel id='overview'>What the project is for</TabPanel>
                <TabPanel id='activity'>What changed this week</TabPanel>
                <TabPanel id='members'>Who works on it</TabPanel>
                <TabPanel id='billing'>What it costs</TabPanel>
                <TabPanel id='settings'>Its name and who can see it</TabPanel>
            </Tabs>
        </div>
    )
}
