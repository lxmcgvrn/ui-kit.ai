import { Separator } from "@ui-kit.ai/components";

export default function SeparatorDefault() {
  return (
    <div
      className="flex w-full max-w-sm flex-col gap-3 text-sm"
      data-example-layout
    >
      <p>Components, with their states and keyboard support</p>
      <Separator />
      <p>A theme of design tokens, in light and dark</p>
    </div>
  );
}
