import { Button, Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'
import { LucideChevronLeft, LucideChevronRight } from 'lucide-react'

export default function TablePagination() {
    return (
        <div className='w-full'>
            <Table aria-label='Stocks'>
                <TableHeader>
                    <Column isRowHeader>Code</Column>
                    <Column>Name</Column>
                    <Column alignment='end'>Price</Column>
                </TableHeader>
                <TableBody>
                    <Row>
                        <Cell>TSLA</Cell>
                        <Cell>Tesla Inc.</Cell>
                        <Cell alignment='end'>735.00</Cell>
                    </Row>
                    <Row>
                        <Cell>AMZN</Cell>
                        <Cell>Amazon.com Inc.</Cell>
                        <Cell alignment='end'>3475.00</Cell>
                    </Row>
                </TableBody>
            </Table>
            <nav
                aria-label='Pages'
                className='mt-4 flex items-center justify-end gap-1 text-sm'
            >
                3–4 of 100
                <Button
                    aria-label='Previous page'
                    isIcon
                    variant='tertiary'
                >
                    <LucideChevronLeft />
                </Button>
                <Button
                    aria-label='Next page'
                    isIcon
                    variant='tertiary'
                >
                    <LucideChevronRight />
                </Button>
            </nav>
        </div>
    )
}
