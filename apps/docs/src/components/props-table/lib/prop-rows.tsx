'use client'

import type { ReactNode } from 'react'

import { Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'

export interface PropRow {
    description: ReactNode
    name: string
    title: ReactNode
    type: ReactNode
}

/**
 * The table's rows, built in the browser's code because {@linkcode Table} can't collect rows that a server
 * component renders. What's in each cell still comes from the server.
 */
export function PropRows({ rows }: { rows: PropRow[] }) {
    return (
        <Table
            aria-label='Props'
            className='min-w-2xl'
            isCompact
        >
            <TableHeader>
                <Column
                    className='text-xs'
                    isRowHeader
                >
                    Prop
                </Column>
                <Column className='text-xs'>Type</Column>
                <Column className='text-xs'>Description</Column>
            </TableHeader>
            <TableBody>
                {rows.map(({ description, name, title, type }) => (
                    <Row
                        className='align-top'
                        key={name}
                    >
                        <Cell className='text-xs/5'>{title}</Cell>
                        <Cell className='w-[48%]'>{type}</Cell>
                        <Cell>{description}</Cell>
                    </Row>
                ))}
            </TableBody>
        </Table>
    )
}
