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

const POSITIONS = ["start", "end", "top", "center"] as const;

export default function SheetPosition() {
  return (
    <div className="flex flex-wrap gap-2" data-example-layout>
      {POSITIONS.map((position) => (
        <SheetTrigger key={position}>
          <Button className="capitalize" variant="secondary">
            {position}
          </Button>
          <Sheet position={position}>
            <SheetDialog>
              <DialogHeader>
                <DialogTitle className="capitalize">{position}</DialogTitle>
                <DialogCloseButton />
              </DialogHeader>
              <DialogContent>Swipe this sheet away to close it.</DialogContent>
            </SheetDialog>
          </Sheet>
        </SheetTrigger>
      ))}
    </div>
  );
}
