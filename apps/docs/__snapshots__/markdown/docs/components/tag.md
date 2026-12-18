# Tag

`Tag` is a short piece of information, such as a status or a category, and is often one of a group.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tag)

```tsx
import { Tag } from "@ui-kit.ai/components";

<div className="grid grid-cols-4 gap-4">
  <Tag className="capitalize">default</Tag>
  <Tag className="capitalize" intent="success">
    success
  </Tag>
  <Tag className="capitalize" intent="warning">
    warning
  </Tag>
  <Tag className="capitalize" intent="error">
    error
  </Tag>
  <Tag className="capitalize" variant="solid">
    default
  </Tag>
  <Tag className="capitalize" intent="success" variant="solid">
    success
  </Tag>
  <Tag className="capitalize" intent="warning" variant="solid">
    warning
  </Tag>
  <Tag className="capitalize" intent="error" variant="solid">
    error
  </Tag>
</div>
```

## Examples

### Slot (left)

```tsx
import { Tag } from "@ui-kit.ai/components";
import { CircleDotIcon } from "lucide-react";

<div className="grid grid-cols-4 gap-4">
  <Tag className="capitalize" slotLeft={<CircleDotIcon />}>
    default
  </Tag>
  <Tag className="capitalize" intent="success" slotLeft={<CircleDotIcon />}>
    success
  </Tag>
  <Tag className="capitalize" intent="warning" slotLeft={<CircleDotIcon />}>
    warning
  </Tag>
  <Tag className="capitalize" intent="error" slotLeft={<CircleDotIcon />}>
    error
  </Tag>
  <Tag className="capitalize" slotLeft={<CircleDotIcon />} variant="solid">
    default
  </Tag>
  <Tag
    className="capitalize"
    intent="success"
    slotLeft={<CircleDotIcon />}
    variant="solid"
  >
    success
  </Tag>
  <Tag
    className="capitalize"
    intent="warning"
    slotLeft={<CircleDotIcon />}
    variant="solid"
  >
    warning
  </Tag>
  <Tag
    className="capitalize"
    intent="error"
    slotLeft={<CircleDotIcon />}
    variant="solid"
  >
    error
  </Tag>
</div>
```

### Slot (right)

```tsx
import { Tag } from "@ui-kit.ai/components";
import { CircleDotIcon } from "lucide-react";

<div className="grid grid-cols-4 gap-4">
  <Tag className="capitalize" slotRight={<CircleDotIcon />}>
    default
  </Tag>
  <Tag className="capitalize" intent="success" slotRight={<CircleDotIcon />}>
    success
  </Tag>
  <Tag className="capitalize" intent="warning" slotRight={<CircleDotIcon />}>
    warning
  </Tag>
  <Tag className="capitalize" intent="error" slotRight={<CircleDotIcon />}>
    error
  </Tag>
  <Tag className="capitalize" slotRight={<CircleDotIcon />} variant="solid">
    default
  </Tag>
  <Tag
    className="capitalize"
    intent="success"
    slotRight={<CircleDotIcon />}
    variant="solid"
  >
    success
  </Tag>
  <Tag
    className="capitalize"
    intent="warning"
    slotRight={<CircleDotIcon />}
    variant="solid"
  >
    warning
  </Tag>
  <Tag
    className="capitalize"
    intent="error"
    slotRight={<CircleDotIcon />}
    variant="solid"
  >
    error
  </Tag>
</div>
```

### TagButton

```tsx
import { TagButton } from "@ui-kit.ai/components";

<div className="grid grid-cols-4 gap-4">
  <TagButton className="capitalize">default</TagButton>
  <TagButton className="capitalize" intent="success">
    success
  </TagButton>
  <TagButton className="capitalize" intent="warning">
    warning
  </TagButton>
  <TagButton className="capitalize" intent="error">
    error
  </TagButton>
  <TagButton className="capitalize" variant="solid">
    default
  </TagButton>
  <TagButton className="capitalize" intent="success" variant="solid">
    success
  </TagButton>
  <TagButton className="capitalize" intent="warning" variant="solid">
    warning
  </TagButton>
  <TagButton className="capitalize" intent="error" variant="solid">
    error
  </TagButton>
</div>
```

### TagLink

```tsx
import { TagLink } from "@ui-kit.ai/components";

<div className="grid grid-cols-4 gap-4">
  <TagLink className="capitalize">default</TagLink>
  <TagLink className="capitalize" intent="success">
    success
  </TagLink>
  <TagLink className="capitalize" intent="warning">
    warning
  </TagLink>
  <TagLink className="capitalize" intent="error">
    error
  </TagLink>
  <TagLink className="capitalize" variant="solid">
    default
  </TagLink>
  <TagLink className="capitalize" intent="success" variant="solid">
    success
  </TagLink>
  <TagLink className="capitalize" intent="warning" variant="solid">
    warning
  </TagLink>
  <TagLink className="capitalize" intent="error" variant="solid">
    error
  </TagLink>
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intent` | `Intent` |  | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isDashed` | `boolean` |  | Whether the tag has a dashed border. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` |  | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `slotLeft` | `React.JSX.Element` |  | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` |  | A decorative element, such as an icon, after the content, with less padding on that side. |
| `variant` | `TagVariant` |  | The tag's visual style. |

Also takes the standard props of its HTML element.
