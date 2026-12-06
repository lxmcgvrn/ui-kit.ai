'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, Cell, Column, Row, Table, TableBody, TableHeader, TableScrollArea } from '@ui-kit.ai/components'
import { listStocksOptions } from '@ui-kit.ai/mocks/sdk'

export default function TableScrolling() {
  const { data } = useQuery(listStocksOptions({ query: { pageSize: 100 } }))

  return (
    <Card>
      <TableScrollArea
        className='max-h-80'
        showShims
      >
        <Table aria-label='Stocks'>
          <TableHeader isSticky>
            <Column
              isRowHeader
              width='1fr'
            >
              Code
            </Column>
            <Column width='4fr'>Name</Column>
            <Column
              alignment='end'
              width='2fr'
            >
              Close
            </Column>
            <Column
              alignment='end'
              width='2fr'
            >
              Change
            </Column>
          </TableHeader>
          <TableBody items={data?.items ?? []}>
            {(stock) => (
              <Row id={stock.id}>
                <Cell>{stock.id}</Cell>
                <Cell>{stock.name}</Cell>
                <Cell alignment='end'>{stock.price_close.toFixed(2)}</Cell>
                <Cell alignment='end'>{stock.percent_change.toFixed(2)}%</Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      </TableScrollArea>
    </Card>
  )
}
