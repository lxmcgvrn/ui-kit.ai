"use client";

import { IconUpload } from "@tabler/icons-react";
import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";

export default function DropZoneGetDropOperation() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone
        getDropOperation={(types) =>
          types.has("image/png") ? "copy" : "cancel"
        }
      >
        <IconUpload />
        <DropZoneLabel>Drop a PNG here</DropZoneLabel>
      </DropZone>
    </div>
  );
}
