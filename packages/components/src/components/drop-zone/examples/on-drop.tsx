"use client";

import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";
import { useState } from "react";

export default function DropZoneOnDrop() {
  const [names, setNames] = useState<string[]>([]);

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone
        onDrop={({ items }) =>
          setNames(
            items
              .filter((item) => item.kind === "file")
              .map(({ name }) => name),
          )
        }
      >
        <DropZoneLabel>Drop files here</DropZoneLabel>
        <p>{names.join(", ") || "No files yet"}</p>
      </DropZone>
    </div>
  );
}
