# AnimatedIcon

`AnimatedIcon` fades from one icon to the next when its icon changes, such as play to pause.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/animated-icon)

```tsx
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { AnimatedIcon, Button } from "@ui-kit.ai/components";
import { useState } from "react";

export default function AnimatedIconDefault() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Button
      aria-label={isPlaying ? "Pause" : "Play"}
      isIcon
      onPress={() => {
        setIsPlaying(!isPlaying);
      }}
      variant="secondary"
    >
      <AnimatedIcon>
        {isPlaying ? <IconPlayerPause /> : <IconPlayerPlay />}
      </AnimatedIcon>
    </Button>
  );
}
```

## Props

### AnimatedIcon

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.JSX.Element \| null` | The icon to show, or `null` for none. It animates when a different icon replaces it, or the same one with a new `key`. |

Also takes any other prop of [the `<span>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span), such as `role`, `tabIndex` or `onClick`.
