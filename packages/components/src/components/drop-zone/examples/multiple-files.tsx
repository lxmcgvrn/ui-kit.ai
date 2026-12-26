"use client";

import { IconUpload } from "@tabler/icons-react";
import {
  Button,
  DropZone,
  DropZoneLabel,
  type DropZoneProps,
  FileTrigger,
  TagGroup,
  TagList,
  TagListItem,
} from "@ui-kit.ai/components";
import { type Key, useState } from "react";

export default function DropZoneMultipleFiles() {
  const [files, setFiles] = useState<File[]>([]);

  const addFiles = (added: File[]) => {
    const names = new Set(added.map(({ name }) => name));

    setFiles((files) => [
      ...files.filter(({ name }) => !names.has(name)),
      ...added,
    ]);
  };

  const onDrop: DropZoneProps["onDrop"] = ({ items }) => {
    const dropped = items.filter((item) => item.kind === "file");
    void Promise.all(dropped.map((item) => item.getFile())).then(addFiles);
  };

  const onRemove = (names: Set<Key>) => {
    setFiles((files) => files.filter(({ name }) => !names.has(name)));
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3" data-example-layout>
      <DropZone onDrop={onDrop}>
        <IconUpload />
        <DropZoneLabel>Drop files here, or browse for them</DropZoneLabel>
        <FileTrigger
          allowsMultiple
          onSelect={(files) => addFiles([...(files ?? [])])}
        >
          <Button variant="secondary">Browse</Button>
        </FileTrigger>
      </DropZone>
      <TagGroup aria-label="Files" onRemove={onRemove}>
        <TagList items={files} renderEmptyState={() => "No files yet"}>
          {({ name }) => (
            <TagListItem className="max-w-full" id={name} textValue={name}>
              <span className="truncate">{name}</span>
            </TagListItem>
          )}
        </TagList>
      </TagGroup>
    </div>
  );
}
