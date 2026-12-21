import { Cell, Column, Heading, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'

export default function TableCompact() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Heading level={3}>Stocks</Heading>
            <Table
                aria-label='Stocks'
                isCompact
            >
                <TableHeader>
                    <Column isRowHeader>Code</Column>
                    <Column>Name</Column>
                    <Column alignment='end'>High</Column>
                </TableHeader>
                <TableBody>
                    <Row>
                        <Cell>TSLA</Cell>
                        <Cell>Tesla Inc.</Cell>
                        <Cell alignment='end'>720.00</Cell>
                    </Row>
                    <Row>
                        <Cell>AMZN</Cell>
                        <Cell>Amazon.com Inc.</Cell>
                        <Cell alignment='end'>3450.00</Cell>
                    </Row>
                </TableBody>
            </Table>
        </div>
    )
}
