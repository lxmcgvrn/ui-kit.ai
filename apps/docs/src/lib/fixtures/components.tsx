import type {
  ComponentProps,
  HTMLAttributes,
  HTMLProps,
  RefAttributes,
  SVGProps,
} from "react";
import type { SeparatorProps as RACSeparatorProps } from "react-aria-components";

type Size = "lg" | "sm";

interface TypesAndDefaultsProps {
  /** @default 'lg' */
  both?: Size;
  /** What it does. */
  described?: string;
  destructured?: Size;
  fromPackage?: ComponentProps<"i">;
  /** Like {@linkcode FunctionDeclaration}. */
  linked?: string;
  nullable?: null | string;
  renamed?: number;
  required: string;
  requiredOrUndefined: string | undefined;
  returnsUndefined?: (value: string) => string | undefined;
  /** @default 'sm' */
  tagged?: Size;
}

export const Arrow = ({ size = "sm" }: { size?: Size }) => <i>{size}</i>;

export function FunctionDeclaration({ size = "sm" }: { size?: Size }) {
  return <i>{size}</i>;
}

export const Heading = (props: HTMLProps<HTMLHeadingElement>) => (
  <h1 {...props} />
);

export const Italic = (props: HTMLProps<HTMLElement>) => <i {...props} />;

export const MappedProps = (props: Record<"end" | "start", string>) => (
  <i>{props.end}</i>
);

export const NoProps = () => <i />;

export const NotDestructured = (props: { size?: Size }) => <i>{props.size}</i>;

export const ReactAttributes = (
  props: HTMLAttributes<HTMLElement> & { id?: string; own?: string },
) => <i {...props} />;

export const ReactAria = (props: RACSeparatorProps) => (
  <i className={props.className} />
);

export const ReactRef = (
  props: RefAttributes<HTMLElement> & { own?: string },
) => <i {...props} />;

export const Section = (props: HTMLProps<HTMLDivElement>) => <div {...props} />;

export const Small = (props: { size: "small" }) => <i>{props.size}</i>;

// Comes after `Small`, so TypeScript meets 'small' before 'large'.
export const SmallOrLarge = (props: {
  level?: 1 | 2 | 10;
  onResize?: (size: "large" | "small" | null) => void;
  size: "large" | "small";
}) => <i>{props.size}</i>;

// Declared by name, ignoring case, with required props among the optional ones.
export const Unsorted = (props: {
  Apple?: string;
  apricot: string;
  banana?: string;
  cherry: string;
  UNSTABLE_date?: string;
}) => <i>{props.cherry}</i>;

export const TypesAndDefaults = ({
  both = "sm",
  destructured = "sm",
  renamed: other = 1,
}: TypesAndDefaultsProps) => (
  <i>
    {both}
    {destructured}
    {other}
  </i>
);

export const Vector = (props: SVGProps<SVGSVGElement>) => <svg {...props} />;
