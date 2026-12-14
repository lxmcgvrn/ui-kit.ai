import type { Meta, StoryObj } from '@storybook/react'
import type { SortDescriptor } from 'react-aria-components'

import {
    Button,
    Card,
    Cell,
    Column,
    Label,
    Row,
    Select,
    SelectButton,
    Table,
    TableBody,
    TableHeader,
    TableScrollArea,
} from '@ui-kit.ai/components'
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
} from 'lucide-react'
import { type ComponentProps, useState } from 'react'

const meta = {
    component: Table,
    parameters: {
        parameters: {
            displayName: 'Default',
        },
    },
    title: 'Table',
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

function Template(args: ComponentProps<typeof Table>) {
    return (
        <Table
            {...args}
            aria-label='Table'
        >
            <TableHeader>
                <Column isRowHeader>Code</Column>
                <Column>Name</Column>
                <Column alignment='end'>High</Column>
                <Column alignment='end'>Open</Column>
                <Column alignment='end'>Close</Column>
            </TableHeader>
            <TableBody>
                <Row>
                    <Cell>TSLA</Cell>
                    <Cell>Tesla Inc.</Cell>
                    <Cell alignment='end'>720.00</Cell>
                    <Cell alignment='end'>710.00</Cell>
                    <Cell alignment='end'>735.00</Cell>
                </Row>
                <Row>
                    <Cell>AMZN</Cell>
                    <Cell>Amazon.com Inc.</Cell>
                    <Cell alignment='end'>3450.00</Cell>
                    <Cell alignment='end'>3420.00</Cell>
                    <Cell alignment='end'>3475.00</Cell>
                </Row>
                <Row>
                    <Cell>GOOGL</Cell>
                    <Cell>Alphabet Inc.</Cell>
                    <Cell alignment='end'>2800.50</Cell>
                    <Cell alignment='end'>2780.00</Cell>
                    <Cell alignment='end'>2825.00</Cell>
                </Row>
            </TableBody>
        </Table>
    )
}

function TemplateCard(args: ComponentProps<typeof Table>) {
    return (
        <Card>
            <Table
                {...args}
                aria-label='Table'
            >
                <TableHeader>
                    <Column isRowHeader>Code</Column>
                    <Column>Name</Column>
                    <Column alignment='end'>High</Column>
                    <Column alignment='end'>Open</Column>
                    <Column alignment='end'>Close</Column>
                </TableHeader>
                <TableBody>
                    <Row>
                        <Cell>TSLA</Cell>
                        <Cell>Tesla Inc.</Cell>
                        <Cell alignment='end'>720.00</Cell>
                        <Cell alignment='end'>710.00</Cell>
                        <Cell alignment='end'>735.00</Cell>
                    </Row>
                    <Row>
                        <Cell>AMZN</Cell>
                        <Cell>Amazon.com Inc.</Cell>
                        <Cell alignment='end'>3450.00</Cell>
                        <Cell alignment='end'>3420.00</Cell>
                        <Cell alignment='end'>3475.00</Cell>
                    </Row>
                    <Row>
                        <Cell>GOOGL</Cell>
                        <Cell>Alphabet Inc.</Cell>
                        <Cell alignment='end'>2800.50</Cell>
                        <Cell alignment='end'>2780.00</Cell>
                        <Cell alignment='end'>2825.00</Cell>
                    </Row>
                </TableBody>
            </Table>
        </Card>
    )
}
function TemplatePagination(args: ComponentProps<typeof Table>) {
    return (
        <div>
            <Table
                {...args}
                aria-label='Table'
            >
                <TableHeader>
                    <Column isRowHeader>Code</Column>
                    <Column>Name</Column>
                    <Column alignment='end'>High</Column>
                    <Column alignment='end'>Open</Column>
                    <Column alignment='end'>Close</Column>
                </TableHeader>
                <TableBody>
                    <Row>
                        <Cell>TSLA</Cell>
                        <Cell>Tesla Inc.</Cell>
                        <Cell alignment='end'>720.00</Cell>
                        <Cell alignment='end'>710.00</Cell>
                        <Cell alignment='end'>735.00</Cell>
                    </Row>
                    <Row>
                        <Cell>AMZN</Cell>
                        <Cell>Amazon.com Inc.</Cell>
                        <Cell alignment='end'>3450.00</Cell>
                        <Cell alignment='end'>3420.00</Cell>
                        <Cell alignment='end'>3475.00</Cell>
                    </Row>
                    <Row>
                        <Cell>GOOGL</Cell>
                        <Cell>Alphabet Inc.</Cell>
                        <Cell alignment='end'>2800.50</Cell>
                        <Cell alignment='end'>2780.00</Cell>
                        <Cell alignment='end'>2825.00</Cell>
                    </Row>
                </TableBody>
            </Table>
            <div className='mt-4 flex w-full items-center justify-between'>
                <span className='text-lo-contrast block shrink-0 text-sm font-medium whitespace-nowrap'>
                    1-10 of 100
                </span>
                <div className='flex items-center justify-center gap-1'>
                    <Button
                        aria-label='First page'
                        isIcon
                        variant='tertiary'
                    >
                        <ChevronsLeftIcon />
                    </Button>
                    <Button
                        aria-label='Previous page'
                        isIcon
                        variant='tertiary'
                    >
                        <ChevronLeftIcon />
                    </Button>
                    <Button
                        aria-label='Page 2'
                        isIcon
                        variant='tertiary'
                    >
                        2
                    </Button>
                    <Button
                        aria-label='Page 3'
                        data-current={true}
                        isIcon
                        variant='primary'
                    >
                        3
                    </Button>
                    <Button
                        aria-label='Page 4'
                        isIcon
                        variant='tertiary'
                    >
                        4
                    </Button>
                    <Button
                        aria-label='Next page'
                        isIcon
                        variant='tertiary'
                    >
                        <ChevronRightIcon />
                    </Button>
                    <Button
                        aria-label='Last page'
                        isIcon
                        variant='tertiary'
                    >
                        <ChevronsRightIcon />
                    </Button>
                </div>
                <Select
                    className='flex w-auto items-center gap-2'
                    defaultValue='10'
                    items={[
                        { id: '10', textValue: '10' },
                        { id: '20', textValue: '20' },
                        { id: '50', textValue: '50' },
                    ]}
                >
                    <Label className='mb-0'>Rows</Label>
                    <SelectButton
                        className='w-auto'
                        isBorderless
                    />
                </Select>
            </div>
        </div>
    )
}

const PAYEES = ['Northwind Traders', 'Contoso Ltd', 'Fabrikam Inc.', 'Tailspin Toys']

const PAYMENTS = Array.from({ length: 40 }, (_, index) => ({
    amount: ((index * 7919) % 50000) / 100,
    id: `PAY-${String(1000 + index)}`,
    payee: PAYEES[index % PAYEES.length] ?? '',
    status: index % 5 === 0 ? 'Pending' : 'Settled',
}))

type Payment = (typeof PAYMENTS)[number]

function sortPayments(payments: Payment[], { column, direction }: SortDescriptor) {
    const key = column as keyof Payment
    const sorted = [...payments].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0))
    return direction === 'descending' ? sorted.reverse() : sorted
}

function TemplateScrollArea(args: ComponentProps<typeof Table>) {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: 'id',
        direction: 'ascending',
    })

    return (
        <Card className='flex h-96 flex-col'>
            <TableScrollArea
                className='min-h-0 flex-1'
                showShims
            >
                <Table
                    {...args}
                    aria-label='Payments'
                    onSortChange={setSortDescriptor}
                    sortDescriptor={sortDescriptor}
                >
                    <TableHeader isSticky>
                        <Column
                            allowsResizing
                            allowsSorting
                            defaultWidth={128}
                            id='id'
                            isRowHeader
                        >
                            Reference
                        </Column>
                        <Column
                            allowsResizing
                            allowsSorting
                            defaultWidth='1fr'
                            id='payee'
                        >
                            Payee
                        </Column>
                        <Column
                            allowsResizing
                            defaultWidth={112}
                            id='status'
                        >
                            Status
                        </Column>
                        <Column
                            alignment='end'
                            allowsSorting
                            defaultWidth={128}
                            id='amount'
                        >
                            Amount
                        </Column>
                    </TableHeader>
                    <TableBody items={sortPayments(PAYMENTS, sortDescriptor)}>
                        {(payment) => (
                            <Row id={payment.id}>
                                <Cell>{payment.id}</Cell>
                                <Cell>{payment.payee}</Cell>
                                <Cell>{payment.status}</Cell>
                                <Cell alignment='end'>{payment.amount.toFixed(2)}</Cell>
                            </Row>
                        )}
                    </TableBody>
                </Table>
            </TableScrollArea>
        </Card>
    )
}

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
    render: Template,
}

export const WithCard: Story = {
    parameters: {
        displayName: 'With card',
    },
    render: TemplateCard,
}

export const Pagination: Story = {
    parameters: {
        displayName: 'Pagination',
    },
    render: TemplatePagination,
}

export const ScrollArea: Story = {
    parameters: {
        displayName: 'Scroll area',
    },
    render: (args) => <TemplateScrollArea {...args} />,
}
