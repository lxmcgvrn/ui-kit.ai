'use client'

import { Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'
import { useDragAndDrop } from 'react-aria-components'
import { useListData } from 'react-stately'

export default function TableReorder() {
  const stocks = useListData({
    getKey: (stock) => stock.id,
    initialItems: [
      { id: 'TSLA', name: 'Tesla Inc.', price: 720 },
      { id: 'AMZN', name: 'Amazon.com Inc.', price: 3450 },
      { id: 'GOOGL', name: 'Alphabet Inc.', price: 2800.5 },
      { id: 'QCOM', name: 'Qualcomm Inc.', price: 140 },
    ],
  })

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ 'text/plain': String(key) })),
    onReorder(event) {
      if (event.target.dropPosition === 'before') {
        stocks.moveBefore(event.target.key, event.keys)
      } else if (event.target.dropPosition === 'after') {
        stocks.moveAfter(event.target.key, event.keys)
      }
    },
  })

  return (
    <Table
      aria-label='Stocks'
      dragAndDropHooks={dragAndDropHooks}
    >
      <TableHeader>
        <Column
          isRowHeader
          width='1fr'
        >
          Code
        </Column>
        <Column width='5fr'>Name</Column>
        <Column
          alignment='end'
          width='2fr'
        >
          Price
        </Column>
      </TableHeader>
      <TableBody items={stocks.items}>
        {(stock) => (
          <Row>
            <Cell>{stock.id}</Cell>
            <Cell>{stock.name}</Cell>
            <Cell alignment='end'>{stock.price.toFixed(2)}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )
}
