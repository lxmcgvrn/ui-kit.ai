"use client";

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
