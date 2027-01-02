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
        "rounded-lg border border-dashed border-lo-contrast p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
