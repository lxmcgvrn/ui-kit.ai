# FileTrigger

`FileTrigger` opens the browser's file picker when a user presses the [`Button`](https://ui-kit.ai/docs/components/button) or [`Link`](https://ui-kit.ai/docs/components/link) inside it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/file-trigger)
-   [React Aria](https://react-aria.adobe.com/FileTrigger)

```tsx
import { Button, FileTrigger } from "@ui-kit.ai/components";

<FileTrigger>
  <Button variant="secondary">Choose a file</Button>
</FileTrigger>
```

## Examples

### Chosen file

```tsx
import { Button, FileTrigger } from "@ui-kit.ai/components";
import { useState } from "react";

export default function FileTriggerOnSelect() {
  const [file, setFile] = useState<File>();

  return (
    <>
      <FileTrigger onSelect={(files) => setFile(files?.[0])}>
        <Button variant="secondary">Choose a file</Button>
      </FileTrigger>
      <p>{file?.name ?? "No file chosen"}</p>
    </>
  );
}
```

### Accepted files

```tsx
import { Button, FileTrigger } from "@ui-kit.ai/components";

<FileTrigger acceptedFileTypes={["image/png", "image/jpeg"]}>
  <Button variant="secondary">Choose a picture</Button>
</FileTrigger>
```

### Multiple files

```tsx
import { Button, FileTrigger } from "@ui-kit.ai/components";

<FileTrigger allowsMultiple>
  <Button variant="secondary">Choose files</Button>
</FileTrigger>
```

### Folder

```tsx
import { Button, FileTrigger } from "@ui-kit.ai/components";

<FileTrigger acceptDirectory>
  <Button variant="secondary">Choose a folder</Button>
</FileTrigger>
```

## Props

### FileTrigger

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `acceptDirectory` | `boolean` | Enables the selection of directories instead of individual files. |
| `acceptedFileTypes` | `readonly string[]` | Specifies what mime type of files are allowed. |
| `allowsMultiple` | `boolean` | Whether multiple files can be selected. |
| `children` | `React.ReactNode` | The children of the component. |
| `defaultCamera` | `"environment" \| "user"` | Specifies the use of a media capture mechanism to capture the media on the spot. |
| `onSelect` | `(files: FileList \| null) => void` | Handler when a user selects a file. |
| `ref` | `React.ForwardedRef<HTMLInputElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
