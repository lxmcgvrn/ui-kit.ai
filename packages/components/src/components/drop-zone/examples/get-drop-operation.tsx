"use client";

import { IconCircleCheck, IconPhoto } from "@tabler/icons-react";
import { AnimatedIcon, DropZone, DropZoneLabel } from "@ui-kit.ai/components";
import { useState } from "react";

export default function DropZoneGetDropOperation() {
  const [name, setName] = useState<string>();

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone
        getDropOperation={(types) =>
          types.has("image/png") ? "copy" : "cancel"
        }
        onDrop={({ items }) =>
          setName(items.find((item) => item.kind === "file")?.name)
        }
      >
        <AnimatedIcon>
          {name == null ? (
            <IconPhoto />
          ) : (
            <IconCircleCheck className="text-lo-contrast intent-success" />
          )}
        </AnimatedIcon>
        <DropZoneLabel>{name ?? "Drop a PNG here"}</DropZoneLabel>
      </DropZone>
    </div>
  );
}
