"use client";

import {
  Cell,
  Column,
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogModal,
  DialogModalOverlay,
  DialogTitle,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "@ui-kit.ai/components";
import { useState } from "react";

const RELEASES = [
  { change: "Tidier styles", date: "2025-10-09", version: "0.0.15" },
  { change: "Better colors", date: "2025-06-15", version: "0.0.14" },
  { change: "Overlay fixes", date: "2025-05-28", version: "0.0.13" },
];

export default function TableOnAction() {
  const [release, setRelease] = useState(RELEASES[0]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Table aria-label="Releases">
        <TableHeader>
          <Column isRowHeader>Version</Column>
          <Column>Date</Column>
        </TableHeader>
        <TableBody items={RELEASES}>
          {(release) => (
            <Row
              id={release.version}
              onAction={() => {
                setRelease(release);
                setIsOpen(true);
              }}
            >
              <Cell>{release.version}</Cell>
              <Cell>{release.date}</Cell>
            </Row>
          )}
        </TableBody>
      </Table>
      <DialogModalOverlay isOpen={isOpen} onOpenChange={setIsOpen}>
        <DialogModal>
          <Dialog>
            <DialogHeader>
              <DialogTitle>{release?.version}</DialogTitle>
              <DialogCloseButton />
            </DialogHeader>
            <DialogContent>
              <p>{release?.change}</p>
            </DialogContent>
          </Dialog>
        </DialogModal>
      </DialogModalOverlay>
    </div>
  );
}
