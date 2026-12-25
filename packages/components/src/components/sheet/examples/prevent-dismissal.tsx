import {
  Button,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Sheet,
  SheetDialog,
  SheetTrigger,
} from "@ui-kit.ai/components";

export default function SheetPreventDismissal() {
  return (
    <SheetTrigger>
      <Button>Delete project</Button>
      <Sheet preventDismissal>
        <SheetDialog role="alertdialog">
          <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
          </DialogHeader>
          <DialogContent>
            Its pages and files are deleted too, and you can’t get them back.
          </DialogContent>
          <DialogFooter className="justify-end">
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button intent="error" slot="close">
              Delete
            </Button>
          </DialogFooter>
        </SheetDialog>
      </Sheet>
    </SheetTrigger>
  );
}
