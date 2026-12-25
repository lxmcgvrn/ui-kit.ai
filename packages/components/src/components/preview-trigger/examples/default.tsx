import { Button, Link, Popover, PreviewTrigger } from "@ui-kit.ai/components";

export default function PreviewTriggerDefault() {
  return (
    <p>
      Every field starts with a{" "}
      <PreviewTrigger>
        <Link className="underline" href="/docs/components/label">
          Label
        </Link>
        <Popover className="w-64 p-4 text-sm">
          <p className="mb-3">
            Names a field for everyone, and focuses it when clicked.
          </p>
          <Button variant="secondary">Copy import</Button>
        </Popover>
      </PreviewTrigger>
      .
    </p>
  );
}
