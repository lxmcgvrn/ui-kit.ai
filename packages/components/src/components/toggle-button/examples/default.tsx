"use client";

import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonDefault() {
  return (
    <ToggleButton defaultSelected>
      {({ isSelected }) => (
        <>
          <AnimatedIcon aria-hidden>
            {isSelected ? <IconPinFilled /> : <IconPin />}
          </AnimatedIcon>
          Pin
        </>
      )}
    </ToggleButton>
  );
}
