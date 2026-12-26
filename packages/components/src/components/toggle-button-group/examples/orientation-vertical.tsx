"use client";

import {
  IconLayoutAlignCenter,
  IconLayoutAlignCenterFilled,
  IconLayoutAlignLeft,
  IconLayoutAlignLeftFilled,
  IconLayoutAlignRight,
  IconLayoutAlignRightFilled,
} from "@tabler/icons-react";
import {
  AnimatedIcon,
  ToggleButton,
  ToggleButtonGroup,
} from "@ui-kit.ai/components";

export default function ToggleButtonGroupOrientationVertical() {
  return (
    <ToggleButtonGroup
      aria-label="Alignment"
      defaultSelectedKeys={["left"]}
      orientation="vertical"
    >
      <ToggleButton aria-label="Left" id="left" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? (
              <IconLayoutAlignLeftFilled />
            ) : (
              <IconLayoutAlignLeft />
            )}
          </AnimatedIcon>
        )}
      </ToggleButton>
      <ToggleButton aria-label="Center" id="center" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? (
              <IconLayoutAlignCenterFilled />
            ) : (
              <IconLayoutAlignCenter />
            )}
          </AnimatedIcon>
        )}
      </ToggleButton>
      <ToggleButton aria-label="Right" id="right" isIcon>
        {({ isSelected }) => (
          <AnimatedIcon aria-hidden>
            {isSelected ? (
              <IconLayoutAlignRightFilled />
            ) : (
              <IconLayoutAlignRight />
            )}
          </AnimatedIcon>
        )}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
