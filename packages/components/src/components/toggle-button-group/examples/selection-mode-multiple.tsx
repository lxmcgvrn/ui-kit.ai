"use client";

import {
  IconBell,
  IconBellFilled,
  IconMail,
  IconMailFilled,
  IconMessage,
  IconMessageFilled,
} from "@tabler/icons-react";
import {
  AnimatedIcon,
  ToggleButton,
  ToggleButtonGroup,
} from "@ui-kit.ai/components";

export default function ToggleButtonGroupSelectionModeMultiple() {
  return (
    <ToggleButtonGroup
      aria-label="Notify me by"
      defaultSelectedKeys={["email", "push"]}
      selectionMode="multiple"
    >
      <ToggleButton aria-label="Email" id="email" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? <IconMailFilled /> : <IconMail />}
          </AnimatedIcon>
        )}
      </ToggleButton>
      <ToggleButton aria-label="Push notification" id="push" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? <IconBellFilled /> : <IconBell />}
          </AnimatedIcon>
        )}
      </ToggleButton>
      <ToggleButton aria-label="Message" id="message" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? <IconMessageFilled /> : <IconMessage />}
          </AnimatedIcon>
        )}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
