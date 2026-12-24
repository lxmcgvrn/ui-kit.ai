import type { ReactNode } from "react";

import { twMerge } from "tailwind-variants";

export function DemoContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "border-lo-contrast rounded-lg border border-dashed p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
