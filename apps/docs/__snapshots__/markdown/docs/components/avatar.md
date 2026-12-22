# Avatar

`Avatar` shows a person's picture, or the initials of their name when there's no picture to show.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/avatar)

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar name="Alex McGovern" />
```

## Examples

### Loading State

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar isLoading name="Alex McGovern" />
```

### No Name

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar />
```

### Single Name

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar name="Alex" />
```

### Square Variant

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar name="Alex McGovern" variant="square" />
```

### Square with Image

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar name="Alex McGovern" src="/alex.jpeg" variant="square" />
```

### With Image

```tsx
import { Avatar } from "@ui-kit.ai/components";

<Avatar name="Alex McGovern" src="/alex.jpeg" />
```

## Props

### Avatar

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `isLoading` | `boolean` | Whether to show a loader in place of the picture or initials. |
| `name` | `string` | The person's name. Without a picture, the avatar shows its initials, or `?` without a name. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `src` | `string` | The URL of the person's picture, such as a remote or data URL. |
| `variant` | `"circle" \| "square"` | The avatar's shape. Default: `"circle"` |
