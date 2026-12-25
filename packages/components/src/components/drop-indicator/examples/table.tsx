"use client";

import {
  Cell,
  Column,
  DropIndicator,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "@ui-kit.ai/components";
import { useDragAndDrop, useListData } from "react-aria-components";

export default function DropIndicatorTable() {
  const list = useListData({
    initialItems: [
      { days: 3, id: "Design" },
      { days: 5, id: "Build" },
      { days: 2, id: "Test" },
    ],
  });

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onReorder: ({ keys, target }) => {
      if (target.dropPosition === "before") {
        list.moveBefore(target.key, keys);
      } else {
        list.moveAfter(target.key, keys);
      }
    },
    renderDropIndicator: (target) => <DropIndicator target={target} />,
  });

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Table aria-label="Steps" dragAndDropHooks={dragAndDropHooks}>
        <TableHeader>
          <Column isRowHeader>Step</Column>
          <Column alignment="end">Days</Column>
        </TableHeader>
        <TableBody items={list.items}>
          {({ days, id }) => (
            <Row>
              <Cell>{id}</Cell>
              <Cell alignment="end">{days}</Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
