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
 *
 * The columns are the same widths on every page, and the table is never narrower than the docs' column at its
 * widest, so a type always has room for the length it's wrapped to.
 */
export function PropRows({ rows }: { rows: PropRow[] }) {
    return (
        <Table
            aria-label='Props'
            className='min-w-184 table-fixed wrap-anywhere'
            isCompact
        >
            <TableHeader>
                <Column
                    className='text-xs'
                    isRowHeader
                    style={{ width: '25%' }}
                >
                    Prop
                </Column>
                <Column
                    className='text-xs'
                    style={{ width: '44%' }}
                >
                    Type
                </Column>
                <Column className='text-xs'>Description</Column>
            </TableHeader>
            <TableBody>
                {rows.map(({ description, name, title, type }) => (
                    <Row
                        className='align-top'
                        key={name}
                    >
                        <Cell className='text-xs/5'>{title}</Cell>
                        <Cell>{type}</Cell>
                        <Cell>{description}</Cell>
                    </Row>
                ))}
            </TableBody>
        </Table>
    )
}
