"use client";

import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonIsIcon() {
  return (
    <ToggleButton aria-label="Pin" defaultSelected isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? <IconPinFilled /> : <IconPin />}
        </AnimatedIcon>
      )}
    </ToggleButton>
  );
}
