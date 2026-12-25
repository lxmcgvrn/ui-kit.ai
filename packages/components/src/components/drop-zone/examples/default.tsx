import { IconUpload } from "@tabler/icons-react";
import {
  Button,
  DropZone,
  DropZoneLabel,
  FileTrigger,
} from "@ui-kit.ai/components";

export default function DropZoneDefault() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone>
        <IconUpload />
        <DropZoneLabel>Drop a file here, or browse for one</DropZoneLabel>
        <FileTrigger>
          <Button variant="secondary">Browse</Button>
        </FileTrigger>
      </DropZone>
    </div>
  );
}
