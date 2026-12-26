"use client";

import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconLayoutAlignCenter,
  IconLayoutAlignCenterFilled,
  IconLayoutAlignLeft,
  IconLayoutAlignLeftFilled,
  IconLayoutAlignRight,
  IconLayoutAlignRightFilled,
} from "@tabler/icons-react";
import {
  AnimatedIcon,
  Button,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from "@ui-kit.ai/components";

export default function ToolbarOrientationVertical() {
  return (
    <Toolbar aria-label="Drawing" orientation="vertical">
      <ToggleButtonGroup aria-label="Alignment" defaultSelectedKeys={["left"]}>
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
      <Separator />
      <Button aria-label="Undo" isIcon variant="tertiary">
        <IconArrowBackUp aria-hidden />
      </Button>
      <Button aria-label="Redo" isIcon variant="tertiary">
        <IconArrowForwardUp aria-hidden />
      </Button>
    </Toolbar>
  );
}
