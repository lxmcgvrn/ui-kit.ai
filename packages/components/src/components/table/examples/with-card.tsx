import { Card, Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'

export default function TableWithCard() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Card>
                <Table aria-label='Table'>
                    <TableHeader>
                        <Column isRowHeader>Code</Column>
                        <Column>Name</Column>
                        <Column alignment='end'>High</Column>
                        <Column alignment='end'>Close</Column>
                    </TableHeader>
                    <TableBody>
                        <Row>
                            <Cell>TSLA</Cell>
                            <Cell>Tesla Inc.</Cell>
                            <Cell alignment='end'>720.00</Cell>
                            <Cell alignment='end'>735.00</Cell>
                        </Row>
                        <Row>
                            <Cell>AMZN</Cell>
                            <Cell>Amazon.com Inc.</Cell>
                            <Cell alignment='end'>3450.00</Cell>
                            <Cell alignment='end'>3475.00</Cell>
                        </Row>
                        <Row>
                            <Cell>GOOGL</Cell>
                            <Cell>Alphabet Inc.</Cell>
                            <Cell alignment='end'>2800.50</Cell>
                            <Cell alignment='end'>2825.00</Cell>
                        </Row>
                    </TableBody>
                </Table>
            </Card>
        </div>
    )
}
