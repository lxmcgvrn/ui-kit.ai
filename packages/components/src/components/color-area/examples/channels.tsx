import { ColorArea } from "@ui-kit.ai/components";

export default function ColorAreaChannels() {
  return (
    <ColorArea
      aria-label="Accent color"
      className="max-w-48"
      defaultValue="#3E63DD"
      xChannel="red"
      yChannel="green"
    />
  );
}
