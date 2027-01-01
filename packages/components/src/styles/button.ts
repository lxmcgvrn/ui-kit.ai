import { tv } from "tailwind-variants";

export const buttonStyles = tv({
  base: "button",
  defaultVariants: {
    variant: "primary",
  },
  variants: {
    isIcon: {
      true: "button--icon",
    },
    variant: {
      primary: "button--primary",
      secondary: "button--secondary",
      tertiary: "button--tertiary",
    },
  },
});
