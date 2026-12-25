import { Button, FileTrigger } from "@ui-kit.ai/components";

export default function FileTriggerAllowsMultiple() {
  return (
    <FileTrigger allowsMultiple>
      <Button variant="secondary">Choose files</Button>
    </FileTrigger>
  );
}
