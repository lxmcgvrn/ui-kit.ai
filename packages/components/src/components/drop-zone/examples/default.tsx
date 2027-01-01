"use client";

import { IconCircleCheck, IconUpload } from "@tabler/icons-react";
import {
  AnimatedIcon,
  Button,
  DropZone,
  DropZoneLabel,
  type DropZoneProps,
  FileTrigger,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function DropZoneDefault() {
  const [file, setFile] = useState<File>();

  const onDrop: DropZoneProps["onDrop"] = ({ items }) => {
    const item = items.find((item) => item.kind === "file");
    void item?.getFile().then(setFile);
  };

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DropZone onDrop={onDrop}>
        <AnimatedIcon>
          {file ? (
            <IconCircleCheck className="text-lo-contrast intent-success" />
          ) : (
            <IconUpload />
          )}
        </AnimatedIcon>
        <DropZoneLabel>
          {file?.name ?? "Drop a file here, or browse for one"}
        </DropZoneLabel>
        <FileTrigger onSelect={(files) => setFile(files?.[0] ?? file)}>
          <Button variant="secondary">{file ? "Replace" : "Browse"}</Button>
        </FileTrigger>
      </DropZone>
    </div>
  );
}
