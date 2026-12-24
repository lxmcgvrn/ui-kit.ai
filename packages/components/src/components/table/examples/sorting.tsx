"use client";

import {
  Cell,
  Column,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "@ui-kit.ai/components";
import { useState } from "react";
import { type SortDescriptor as RACSortDescriptor } from "react-aria-components";

const RELEASES = [
  { changes: "1", date: "2025-10-09", version: "0.0.15" },
  { changes: "4", date: "2025-06-15", version: "0.0.14" },
  { changes: "3", date: "2025-05-28", version: "0.0.13" },
  { changes: "1", date: "2025-05-22", version: "0.0.12" },
];

export default function TableSorting() {
  const [sortDescriptor, setSortDescriptor] = useState<RACSortDescriptor>({
    column: "version",
    direction: "descending",
  });

  const column = sortDescriptor.column as keyof (typeof RELEASES)[number];
  const order = sortDescriptor.direction === "ascending" ? 1 : -1;
  const releases = [...RELEASES].sort(
    (a, b) =>
      order * a[column].localeCompare(b[column], "en", { numeric: true }),
  );

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Table
        aria-label="Releases"
        onSortChange={setSortDescriptor}
        sortDescriptor={sortDescriptor}
      >
        <TableHeader>
          <Column allowsSorting id="version" isRowHeader>
            Version
          </Column>
          <Column allowsSorting id="date">
            Date
          </Column>
          <Column alignment="end" allowsSorting id="changes">
            Changes
          </Column>
        </TableHeader>
        <TableBody items={releases}>
          {({ changes, date, version }) => (
            <Row id={version}>
              <Cell>{version}</Cell>
              <Cell>{date}</Cell>
              <Cell alignment="end">{changes}</Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
