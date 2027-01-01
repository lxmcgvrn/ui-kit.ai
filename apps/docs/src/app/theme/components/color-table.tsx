"use client";

import type { ReactNode } from "react";

import { IconCircleOff } from "@tabler/icons-react";
import {
  Cell,
  CodeInline,
  Column,
  Row,
  Table,
  TableBody,
  TableHeader,
  Tooltip,
  TooltipTrigger,
} from "@ui-kit.ai/components";
import { Color } from "@ui-kit.ai/theme";
import { Button as RACButton } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

/** Each intent's name, with its class, which has to be written out for Tailwind to find it. */
const INTENTS = [
  ["default", ""],
  ["info", "intent-info"],
  ["success", "intent-success"],
  ["warning", "intent-warning"],
  ["error", "intent-error"],
] as const;

interface ColorTableProps {
  /**
   * What each swatch shows, in its color.
   */
  children: ReactNode;
  /**
   * The colors, from low to high contrast.
   */
  colors: ColorWithClass[];
  label: string;
}

/** The colors with a class. An accent background sets the other one. */
type ColorWithClass = Exclude<Color, Color.ON_ACCENT>;

export function ColorTableBg() {
  return (
    <ColorTable
      colors={[
        Color.BG_BASE,
        Color.BG_BASE_RAISED,
        Color.BG_TINT_LO_CONTRAST,
        Color.BG_TINT_MD_CONTRAST,
        Color.BG_TINT_HI_CONTRAST,
        Color.BG_ACCENT_LO_CONTRAST,
        Color.BG_ACCENT_MD_CONTRAST,
        Color.BG_ACCENT_HI_CONTRAST,
        Color.BG_OVERLAY,
      ]}
      label="Background colors"
    >
      Aa
    </ColorTable>
  );
}

export function ColorTableBorder() {
  return (
    <ColorTable
      colors={[
        Color.BORDER_LO_CONTRAST,
        Color.BORDER_MD_CONTRAST,
        Color.BORDER_HI_CONTRAST,
      ]}
      label="Border colors"
    >
      <IconCircleOff className="stroke-current *:stroke-1" />
    </ColorTable>
  );
}

export function ColorTableOutline() {
  return (
    <ColorTable colors={[Color.OUTLINE_FOCUS]} label="Outline colors">
      <IconCircleOff className="stroke-current *:stroke-1" />
    </ColorTable>
  );
}

export function ColorTableText() {
  return (
    <ColorTable
      colors={[
        Color.TEXT_PLACEHOLDER,
        Color.TEXT_LO_CONTRAST,
        Color.TEXT_HI_CONTRAST,
      ]}
      label="Text colors"
    >
      Aa
    </ColorTable>
  );
}

function ColorTable({ children, colors, label }: ColorTableProps) {
  return (
    <Table aria-label={label} className="my-8" isCompact>
      <TableHeader className="**:border-b-0">
        <Column className="text-xs" isRowHeader>
          Utility class
        </Column>
        <Column className="pl-0 text-xs">CSS variable</Column>
        {INTENTS.map(([intent]) => (
          <Column
            alignment="center"
            className="pr-0 pl-2 text-xs capitalize"
            data-no-markdown
            key={intent}
          >
            {intent}
          </Column>
        ))}
      </TableHeader>
      <TableBody>
        {colors.map((color) => (
          <Row key={color}>
            <Cell className="border-0 text-xs font-medium">
              <CodeInline>{color}</CodeInline>
            </Cell>
            <Cell className="border-0 pl-0 text-xs font-medium">
              <CodeInline>{`--theme-default-${color}`}</CodeInline>
            </Cell>
            {INTENTS.map(([intent, className]) => (
              <Cell
                className={twMerge("w-15 border-0 py-1 pr-0 pl-2", className)}
                data-no-markdown
                key={intent}
              >
                <TooltipTrigger>
                  <RACButton className={swatchStyles({ color })}>
                    {children}
                  </RACButton>
                  <Tooltip>
                    <p>
                      <strong className="font-medium">Utility class</strong>:{" "}
                      {color} <br />
                      <strong className="font-medium">Intent</strong>:{" "}
                      <span className="capitalize">{intent}</span> <br />
                    </p>
                  </Tooltip>
                </TooltipTrigger>
              </Cell>
            ))}
          </Row>
        ))}
      </TableBody>
    </Table>
  );
}

const swatchStyles = tv({
  base: [
    "mx-auto flex items-center justify-center",
    "size-10 sm:size-13",
    "rounded-sm focus-ring",
  ],
  variants: {
    color: {
      [Color.BG_ACCENT_HI_CONTRAST]: "bg-accent-hi-contrast text-hi-contrast",
      [Color.BG_ACCENT_LO_CONTRAST]: "bg-accent-lo-contrast text-hi-contrast",
      [Color.BG_ACCENT_MD_CONTRAST]: "bg-accent-md-contrast text-hi-contrast",
      [Color.BG_BASE]: "bg-base text-hi-contrast",
      [Color.BG_BASE_RAISED]: "bg-base-raised text-hi-contrast",
      [Color.BG_OVERLAY]: "bg-overlay text-hi-contrast",
      [Color.BG_TINT_HI_CONTRAST]: "bg-tint-hi-contrast text-hi-contrast",
      [Color.BG_TINT_LO_CONTRAST]: "bg-tint-lo-contrast text-hi-contrast",
      [Color.BG_TINT_MD_CONTRAST]: "bg-tint-md-contrast text-hi-contrast",
      [Color.BORDER_HI_CONTRAST]:
        "border border-hi-contrast text-(--theme-default-border-hi-contrast)",
      [Color.BORDER_LO_CONTRAST]:
        "border border-lo-contrast text-(--theme-default-border-lo-contrast)",
      [Color.BORDER_MD_CONTRAST]:
        "border border-md-contrast text-(--theme-default-border-md-contrast)",
      [Color.OUTLINE_FOCUS]: [
        "border border-lo-contrast text-(--theme-default-outline-focus)",
        "outline-2 -outline-offset-2 outline-focus",
      ],
      [Color.TEXT_HI_CONTRAST]: "border border-lo-contrast text-hi-contrast",
      [Color.TEXT_LO_CONTRAST]: "border border-lo-contrast text-lo-contrast",
      [Color.TEXT_PLACEHOLDER]: "border border-lo-contrast text-placeholder",
    } satisfies Record<ColorWithClass, string | string[]>,
  },
});
