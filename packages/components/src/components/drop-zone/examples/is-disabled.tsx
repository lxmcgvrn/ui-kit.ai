import { IconUpload } from "@tabler/icons-react";
import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";

export default function DropZoneIsDisabled() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone isDisabled>
        <IconUpload />
        <DropZoneLabel>Drop a file here</DropZoneLabel>
      </DropZone>
    </div>
  );
}
