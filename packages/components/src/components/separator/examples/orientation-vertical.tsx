import { Link, Separator } from "@ui-kit.ai/components";

export default function SeparatorOrientationVertical() {
  return (
    <div className="flex gap-3 text-sm" data-example-layout>
      <Link href="#">Docs</Link>
      <Separator orientation="vertical" />
      <Link href="#">Components</Link>
      <Separator orientation="vertical" />
      <Link href="#">Theme</Link>
    </div>
  );
}
