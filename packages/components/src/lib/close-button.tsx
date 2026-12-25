import { IconX } from "@tabler/icons-react";

import { Button, type ButtonProps } from "../components/button/button";

export interface CloseButtonProps extends Omit<
  ButtonProps,
  "children" | "isIcon" | "slot" | "type" | "variant"
> {}

/**
 * A button that closes what it's in, which React Aria finds by its slot.
 */
export function CloseButton(props: CloseButtonProps) {
  return (
    <Button {...props} isIcon slot="close" type="button" variant="tertiary">
      <IconX aria-hidden />
    </Button>
  );
}
CloseButton.displayName = "CloseButton";
