'use client'

import type { StockWatchlistItem } from '@ui-kit.ai/mocks/sdk'

import { useQuery } from '@tanstack/react-query'
import {
  Button,
  Card,
  Cell,
  Column,
  Drawer,
  DrawerCloseButton,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Row,
  Table,
  TableBody,
  TableHeader,
  TableScrollArea,
} from '@ui-kit.ai/components'
import { listStocksOptions } from '@ui-kit.ai/mocks/sdk'

const TRADE_COUNT = 40

export default function TableRowActionDrawer() {
  const { data } = useQuery(listStocksOptions({ query: { pageSize: 4 } }))

  return (
    <Card>
      <Table aria-label='Stocks'>
        <TableHeader>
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
            Activity
          </Column>
        </TableHeader>
        <TableBody items={data?.items ?? []}>
          {(stock) => (
            <Row id={stock.id}>
              <Cell>{stock.id}</Cell>
              <Cell>{stock.name}</Cell>
              <Cell alignment='end'>
                <TradesDrawer stock={stock} />
              </Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    </Card>
  )
}

/** A trade a day, each priced within 5% of the close. */
function getTrades(stock: StockWatchlistItem) {
  return Array.from({ length: TRADE_COUNT }, (_, index) => ({
    date: new Date(Date.UTC(2026, 10, 30 - index)).toISOString().slice(0, 10),
    id: `${stock.id}-${String(index)}`,
    price: (stock.price_close * (1 + (((index * 7) % 11) - 5) / 100)).toFixed(2),
    shares: ((index * 37) % 90) + 10,
    side: index % 3 === 0 ? 'Sell' : 'Buy',
  }))
}

function TradesDrawer({ stock }: { stock: StockWatchlistItem }) {
  return (
    <DrawerTrigger>
      <Button variant='secondary'>View trades</Button>
      <Drawer>
        <DrawerHeader>
          <DrawerTitle>{stock.name} trades</DrawerTitle>
          <DrawerCloseButton />
        </DrawerHeader>
        <TableScrollArea
          className='min-h-0 flex-1'
          showShims
        >
          <Table aria-label={`${stock.name} trades`}>
            <TableHeader isSticky>
              <Column isRowHeader>Date</Column>
              <Column>Side</Column>
              <Column alignment='end'>Shares</Column>
              <Column alignment='end'>Price</Column>
            </TableHeader>
            <TableBody items={getTrades(stock)}>
              {(trade) => (
                <Row id={trade.id}>
                  <Cell>{trade.date}</Cell>
                  <Cell>{trade.side}</Cell>
                  <Cell alignment='end'>{trade.shares}</Cell>
                  <Cell alignment='end'>{trade.price}</Cell>
                </Row>
              )}
            </TableBody>
          </Table>
        </TableScrollArea>
      </Drawer>
    </DrawerTrigger>
  )
}
