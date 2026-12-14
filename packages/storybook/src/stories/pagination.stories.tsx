import type { Meta, StoryObj } from '@storybook/react'

import { Pagination } from '@ui-kit.ai/components'

const meta = {
    args: {
        total: 240,
    },
    component: Pagination,
    title: 'Pagination',
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}

export const MiddlePage: Story = {
    args: {
        defaultPage: 12,
    },
    parameters: {
        displayName: 'Middle page',
    },
}

export const PageSizeOptions: Story = {
    args: {
        defaultPageSize: 25,
        pageSizeOptions: [25, 50, 100],
    },
    parameters: {
        displayName: 'Page size options',
    },
}

export const SiblingCount: Story = {
    args: {
        defaultPage: 12,
        siblingCount: 2,
    },
    parameters: {
        displayName: 'Sibling count',
    },
}

export const Empty: Story = {
    args: {
        total: 0,
    },
    parameters: {
        displayName: 'Empty',
    },
}

export const IsLoading: Story = {
    args: {
        isLoading: true,
        total: 0,
    },
    parameters: {
        displayName: 'Loading',
    },
}
