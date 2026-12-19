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
import { LucideCircleDot } from "lucide-react";

<div className="grid grid-cols-4 gap-4">
  <Tag className="capitalize" slotLeft={<LucideCircleDot />}>
    default
  </Tag>
  <Tag className="capitalize" intent="success" slotLeft={<LucideCircleDot />}>
    success
  </Tag>
  <Tag className="capitalize" intent="warning" slotLeft={<LucideCircleDot />}>
    warning
  </Tag>
  <Tag className="capitalize" intent="error" slotLeft={<LucideCircleDot />}>
    error
  </Tag>
  <Tag className="capitalize" slotLeft={<LucideCircleDot />} variant="solid">
    default
  </Tag>
  <Tag
    className="capitalize"
    intent="success"
    slotLeft={<LucideCircleDot />}
    variant="solid"
  >
    success
  </Tag>
  <Tag
    className="capitalize"
    intent="warning"
    slotLeft={<LucideCircleDot />}
    variant="solid"
  >
    warning
  </Tag>
  <Tag
    className="capitalize"
    intent="error"
    slotLeft={<LucideCircleDot />}
    variant="solid"
  >
    error
  </Tag>
</div>
```

### Slot (right)

```tsx
import { Tag } from "@ui-kit.ai/components";
import { LucideCircleDot } from "lucide-react";

<div className="grid grid-cols-4 gap-4">
  <Tag className="capitalize" slotRight={<LucideCircleDot />}>
    default
  </Tag>
  <Tag className="capitalize" intent="success" slotRight={<LucideCircleDot />}>
    success
  </Tag>
  <Tag className="capitalize" intent="warning" slotRight={<LucideCircleDot />}>
    warning
  </Tag>
  <Tag className="capitalize" intent="error" slotRight={<LucideCircleDot />}>
    error
  </Tag>
  <Tag className="capitalize" slotRight={<LucideCircleDot />} variant="solid">
    default
  </Tag>
  <Tag
    className="capitalize"
    intent="success"
    slotRight={<LucideCircleDot />}
    variant="solid"
  >
    success
  </Tag>
  <Tag
    className="capitalize"
    intent="warning"
    slotRight={<LucideCircleDot />}
    variant="solid"
  >
    warning
  </Tag>
  <Tag
    className="capitalize"
    intent="error"
    slotRight={<LucideCircleDot />}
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

| Prop | Type | Description |
| --- | --- | --- |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isDashed` | `boolean` | Whether the tag has a dashed border. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `variant` | `TagVariant` | The tag's visual style. |

Also takes the standard props of its element.
