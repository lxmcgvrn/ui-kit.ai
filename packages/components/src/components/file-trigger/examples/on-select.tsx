"use client";

import { Button, FileTrigger } from "@ui-kit.ai/components";
import { useState } from "react";

export default function FileTriggerOnSelect() {
  const [file, setFile] = useState<File>();

  return (
    <div className="flex items-center gap-3" data-example-layout>
      <FileTrigger onSelect={(files) => setFile(files?.[0])}>
        <Button variant="secondary">Choose a file</Button>
      </FileTrigger>
      <p>{file?.name ?? "No file chosen"}</p>
    </div>
  );
}
