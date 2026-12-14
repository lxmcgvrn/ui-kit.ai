import type { Meta, StoryObj } from '@storybook/react'
import type { NavigationTreeItemSchema } from '@ui-kit.ai/components'

import { NavigationTree } from '@ui-kit.ai/components'
import {
    BookOpenIcon,
    CalendarIcon,
    FlaskConicalIcon,
    HomeIcon,
    PackageIcon,
    SproutIcon,
    TruckIcon,
} from 'lucide-react'

const items: NavigationTreeItemSchema[] = [
    { href: '/overview', icon: <HomeIcon />, id: 'overview', textValue: 'Overview' },
    { href: '/calendar', icon: <CalendarIcon />, id: 'calendar', textValue: 'Sowing calendar' },
    {
        id: 'nursery',
        items: [
            {
                icon: <SproutIcon />,
                id: 'seedlings',
                items: [
                    { href: '/seedlings/tomatoes', id: 'tomatoes', textValue: 'Tomatoes' },
                    { href: '/seedlings/squash', id: 'squash', textValue: 'Squash' },
                    { href: '/seedlings/herbs', id: 'herbs', textValue: 'Herbs' },
                ],
                textValue: 'Seedlings',
            },
            {
                href: '/trials',
                icon: <FlaskConicalIcon />,
                id: 'trials',
                items: [
                    { href: '/trials/soil-mix', id: 'soil-mix', textValue: 'Soil mix' },
                    { href: '/trials/watering', id: 'watering', textValue: 'Watering' },
                ],
                textValue: 'Trials',
            },
        ],
        textValue: 'Nursery',
        variant: 'category',
    },
    {
        id: 'dispatch',
        items: [
            {
                href: '/orders',
                icon: <PackageIcon />,
                id: 'orders',
                slotRight: 12,
                textValue: 'Open orders',
            },
            { href: '/deliveries', icon: <TruckIcon />, id: 'deliveries', textValue: 'Deliveries' },
            { href: '/handbook', icon: <BookOpenIcon />, id: 'handbook', textValue: 'Handbook' },
        ],
        textValue: 'Dispatch',
        variant: 'category',
    },
]

const meta = {
    args: {
        'aria-label': 'Garden centre',
        className: 'w-60',
        defaultExpandedKeys: ['nursery', 'seedlings', 'dispatch'],
        items,
        selectedRoute: '/seedlings/squash',
    },
    component: NavigationTree,
    title: 'NavigationTree',
} satisfies Meta<typeof NavigationTree>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}

export const FoldedCurrentPage: Story = {
    args: {
        defaultExpandedKeys: ['nursery', 'dispatch'],
    },
    parameters: {
        displayName: 'Folded current page',
    },
}
