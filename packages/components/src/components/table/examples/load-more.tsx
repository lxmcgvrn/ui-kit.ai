"use client";

import {
  Cell,
  Column,
  Loader,
  Row,
  Table,
  TableBody,
  TableHeader,
  TableLoadMoreItem,
} from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function TableLoadMore() {
  const [count, setCount] = useState(20);
  const [isLoading, startLoading] = useTransition();
  const issues = Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    status: index % 3 === 0 ? "Open" : "Closed",
    title: `Issue ${index + 1}`,
  }));

  const onLoadMore = () => {
    if (isLoading) {
      return;
    }
    startLoading(async () => {
      await loadNextPage();
      setCount((count) => count + 20);
    });
  };

  return (
    <div className="h-52 w-full max-w-sm overflow-auto" data-example-layout>
      <Table aria-label="Issues">
        <TableHeader>
          <Column isRowHeader>Title</Column>
          <Column>Status</Column>
        </TableHeader>
        <TableBody>
          <RACCollection items={issues}>
            {({ status, title }) => (
              <Row>
                <Cell>{title}</Cell>
                <Cell>{status}</Cell>
              </Row>
            )}
          </RACCollection>
          <TableLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
            <Loader /> Loading more…
          </TableLoadMoreItem>
        </TableBody>
      </Table>
    </div>
  );
}
