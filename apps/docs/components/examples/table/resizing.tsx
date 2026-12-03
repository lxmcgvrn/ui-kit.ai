'use client'

import { Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'

const STOCKS = [
  { close: 720, high: 735, id: 'TSLA', name: 'Tesla Inc.', open: 710 },
  { close: 3450, high: 3475, id: 'AMZN', name: 'Amazon.com Inc.', open: 3420 },
  { close: 2800.5, high: 2825, id: 'GOOGL', name: 'Alphabet Inc.', open: 2780 },
  { close: 140, high: 142, id: 'QCOM', name: 'Qualcomm Inc.', open: 138 },
]

export default function TableResizing() {
  return (
    <Table aria-label='Stocks'>
      <TableHeader>
        <Column
          allowsResizing
          defaultWidth='1fr'
          id='id'
          isRowHeader
          minWidth={80}
        >
          Code
        </Column>
        <Column
          allowsResizing
          defaultWidth='5fr'
          id='name'
          minWidth={120}
        >
          Name
        </Column>
        <Column
          alignment='end'
          allowsResizing
          defaultWidth='2fr'
          id='high'
          minWidth={80}
        >
          High
        </Column>
        <Column
          alignment='end'
          allowsResizing
          defaultWidth='2fr'
          id='open'
          minWidth={80}
        >
          Open
        </Column>
        <Column
          alignment='end'
          allowsResizing
          defaultWidth='2fr'
          id='close'
          minWidth={80}
        >
          Close
        </Column>
      </TableHeader>
      <TableBody items={STOCKS}>
        {(stock) => (
          <Row id={stock.id}>
            <Cell>{stock.id}</Cell>
            <Cell>{stock.name}</Cell>
            <Cell alignment='end'>{stock.high.toFixed(2)}</Cell>
            <Cell alignment='end'>{stock.open.toFixed(2)}</Cell>
            <Cell alignment='end'>{stock.close.toFixed(2)}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )
}
