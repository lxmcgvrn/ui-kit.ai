import { Button, FileTrigger } from "@ui-kit.ai/components";

export default function FileTriggerAcceptedFileTypes() {
  return (
    <FileTrigger acceptedFileTypes={["image/png", "image/jpeg"]}>
      <Button variant="secondary">Choose a picture</Button>
    </FileTrigger>
  );
}
