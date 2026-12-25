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

const RELEASES = [
  "Sheets that slide in from the edge of the screen",
  "Toasts, for the result of what a user just did",
  "Steps, for a process with more than one page",
  "Trees, with rows that fold away and drag",
  "Lists that reorder with a drag or the keyboard",
  "Calendars, for one date or a range of them",
  "Sliders, for a number between two others",
  "Switches, for a setting that takes effect at once",
];

export default function SheetSnapPoints() {
  return (
    <SheetTrigger>
      <Button>What’s new</Button>
      <Sheet snapPoints={["50%"]}>
        <SheetDialog>
          <DialogHeader>
            <DialogTitle>What’s new</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogContent>
            <ul className="grid gap-2">
              {RELEASES.map((release) => (
                <li key={release}>{release}</li>
              ))}
            </ul>
          </DialogContent>
        </SheetDialog>
      </Sheet>
    </SheetTrigger>
  );
}
