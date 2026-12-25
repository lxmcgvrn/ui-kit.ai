import { Button, FileTrigger } from "@ui-kit.ai/components";

export default function FileTriggerAcceptDirectory() {
  return (
    <FileTrigger acceptDirectory>
      <Button variant="secondary">Choose a folder</Button>
    </FileTrigger>
  );
}
