import type { ReactNode } from "react";

import { IconCheck, IconX } from "@tabler/icons-react";
import { isValidElement } from "react";
import { twMerge } from "tailwind-variants";

import { Paragraph } from "./paragraph";

/** Something to do, marked with a check. */
export function Do({ children }: { children: ReactNode }) {
  return (
    <Guideline className="intent-success" icon={<IconCheck />} label="Do">
      {children}
    </Guideline>
  );
}

/** Something not to do, marked with a cross. */
export function Dont({ children }: { children: ReactNode }) {
  return (
    <Guideline className="intent-error" icon={<IconX />} label="Don't">
      {children}
    </Guideline>
  );
}

/** A page's dos and don'ts, under its "Usage guidelines". */
export function Guidelines({ children }: { children: ReactNode }) {
  return <ul className="mb-4 flex flex-col gap-2">{children}</ul>;
}

/** The icon carries the color, and the label the meaning, so the Markdown copy keeps only the label. */
function Guideline({
  children,
  className,
  icon,
  label,
}: {
  children: ReactNode;
  className: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <li className="flex items-start gap-2">
      <span
        aria-hidden
        className={twMerge("flex svg-lh shrink-0 text-lo-contrast", className)}
        data-no-markdown
      >
        {icon}
      </span>
      <span>
        <strong className="font-medium text-hi-contrast">{label}:</strong>{" "}
        {unwrap(children)}
      </span>
    </li>
  );
}

/** MDX puts an item that spans lines in the source in a paragraph, which would push it below its label. */
function unwrap(children: ReactNode): ReactNode {
  if (
    isValidElement<{ children: ReactNode }>(children) &&
    children.type === Paragraph
  ) {
    return children.props.children;
  }
  return children;
}
