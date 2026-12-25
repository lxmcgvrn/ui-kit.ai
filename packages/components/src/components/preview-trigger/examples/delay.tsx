import { Link, Popover, PreviewTrigger } from "@ui-kit.ai/components";

export default function PreviewTriggerDelay() {
  return (
    <PreviewTrigger closeDelay={0} delay={0}>
      <Link className="underline" href="/docs/components/label">
        Label
      </Link>
      <Popover className="p-4 text-sm">Opens and closes at once.</Popover>
    </PreviewTrigger>
  );
}
