# ItemIcon

`ItemIcon` shows a row's icon in a square, beside its text and description, in a list such as a [`ListBox`](https://ui-kit.ai/docs/components/list-box) or [`Menu`](https://ui-kit.ai/docs/components/menu). It changes color along with the row when keyboard focus moves onto it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/item-icon)

```tsx
import { IconFileTypePdf, IconFileTypePng, IconFileTypeSvg } from "@tabler/icons-react";
import { ItemIcon, ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Files"
  items={[
    {
      description: "Edited today",
      icon: (
        <ItemIcon>
          <IconFileTypePdf />
        </ItemIcon>
      ),
      id: "release-notes",
      textValue: "Release notes.pdf",
    },
    {
      description: "Edited yesterday",
      icon: (
        <ItemIcon>
          <IconFileTypeSvg />
        </ItemIcon>
      ),
      id: "logo",
      textValue: "Logo.svg",
    },
    {
      description: "Edited last week",
      icon: (
        <ItemIcon>
          <IconFileTypePng />
        </ItemIcon>
      ),
      id: "homepage",
      textValue: "Homepage.png",
    },
  ]}
  selectionMode="single"
/>
```

## Props

### ItemIcon

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The icon. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
