# Skeleton

`Skeleton` is an animated placeholder in the shape of content that's still loading, such as text.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/skeleton)

```tsx
import { Card, CardBody, CardHeader, Skeleton } from "@ui-kit.ai/components";

<Card>
  <CardHeader className="justify-start gap-2">
    <Skeleton className="size-10 rounded-full" />
    <Skeleton className="h-6 w-24 rounded-sm" />
  </CardHeader>
  <CardBody className="flex flex-col gap-4">
    <Skeleton className="h-4 w-full rounded-sm" />
    <Skeleton className="h-4 w-full rounded-sm" />
    <Skeleton className="h-4 w-1/3 rounded-sm" />
  </CardBody>
</Card>
```

## Props

### Skeleton

Takes any prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `className`, `role`, `tabIndex` or `onClick`.
