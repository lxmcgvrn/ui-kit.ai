import { ColorArea } from "@ui-kit.ai/components";

export default function ColorAreaChannels() {
  return (
    <div className="w-full max-w-48" data-example-layout>
      <ColorArea
        aria-label="Accent color"
        defaultValue="#3E63DD"
        xChannel="red"
        yChannel="green"
      />
    </div>
  );
}
