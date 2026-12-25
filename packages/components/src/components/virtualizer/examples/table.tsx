"use client";

import {
  Cell,
  Column,
  Row,
  Table,
  TableBody,
  TableHeader,
  TableLayout,
  Virtualizer,
} from "@ui-kit.ai/components";

const issues = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  status: index % 3 === 0 ? "Open" : "Closed",
  title: `Issue ${index + 1}`,
}));

export default function VirtualizerTable() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Virtualizer
        layout={TableLayout}
        layoutOptions={{ headingHeight: 40, rowHeight: 40 }}
      >
        <Table aria-label="Issues" className="h-52 overflow-auto">
          <TableHeader className="bg-base-raised h-full">
            <Column isRowHeader>Title</Column>
            <Column>Status</Column>
          </TableHeader>
          <TableBody items={issues}>
            {({ status, title }) => (
              <Row>
                <Cell>{title}</Cell>
                <Cell>{status}</Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      </Virtualizer>
    </div>
  );
}
