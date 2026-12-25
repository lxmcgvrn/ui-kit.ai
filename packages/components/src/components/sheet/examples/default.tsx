import {
  Button,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Sheet,
  SheetDialog,
  SheetTrigger,
} from "@ui-kit.ai/components";

export default function SheetDefault() {
  return (
    <SheetTrigger>
      <Button>What’s new</Button>
      <Sheet>
        <SheetDialog>
          <DialogHeader>
            <DialogTitle>What’s new</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogContent>
            Sheets slide in from an edge of the screen. Swipe down, press Escape
            or click outside to close one.
          </DialogContent>
        </SheetDialog>
      </Sheet>
    </SheetTrigger>
  );
}
