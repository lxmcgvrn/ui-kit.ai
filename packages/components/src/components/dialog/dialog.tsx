"use client";

import type { ForwardedRef, HTMLProps, ReactNode } from "react";
import type {
  DialogProps as RACDialogProps,
  DialogTriggerProps as RACDialogTriggerProps,
  ModalOverlayProps as RACModalOverlayProps,
} from "react-aria-components";

import { IconX } from "@tabler/icons-react";
import { useContext } from "react";
import {
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  Modal as RACModal,
  ModalOverlay as RACModalOverlay,
  OverlayTriggerStateContext as RACOverlayTriggerStateContext,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { Button, type ButtonProps } from "../button/button";
import { Heading, type HeadingProps } from "../heading/heading";

/* -----------------------------------------------------------------------------
 * Dialog
 * ---------------------------------------------------------------------------*/

export interface DialogProps extends RACDialogProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
  /**
   * How wide the dialog is on larger screens. On small screens, it fills the width.
   */
  width?: "lg" | "md" | "sm";
}

/**
 * {@linkcode Dialog} shows content in an overlay above the rest of the page, such as a form or a question.
 *
 * @see https://react-aria.adobe.com/Modal
 */
export function Dialog({ width = "sm", ...props }: DialogProps) {
  return (
    <RACDialog
      {...props}
      className={twMerge(dialogStyles({ width }), props.className)}
    />
  );
}
Dialog.displayName = "Dialog";

const dialogStyles = tv({
  base: [
    "group/dialog",

    "relative",
    "h-dvh max-h-dvh w-full max-w-dvw",
    "md:h-[unset] md:max-h-[inherit]",
    "flex flex-col",
    "rounded-none border",
    "max-md:border-0",
    "md:rounded-lg md:shadow-2xl",
    "text-left",
    "outline-0",

    "bg-base-raised text-lo-contrast border-lo-contrast",

    "[[data-placement]>&]:p-4",
  ],
  variants: {
    width: {
      lg: "md:w-[max(50rem,50dvw)]",
      md: "md:w-[max(35rem,35dvw)]",
      sm: "md:w-96",
    },
  },
});

/* -----------------------------------------------------------------------------
 * DialogCloseButton
 * ---------------------------------------------------------------------------*/

export interface DialogCloseButtonProps extends Omit<
  ButtonProps,
  "aria-label" | "name" | "type" | "variant"
> {}

/**
 * {@linkcode DialogCloseButton} closes its {@linkcode Dialog}.
 */
export function DialogCloseButton(props: DialogCloseButtonProps) {
  const { close } = useContext(RACOverlayTriggerStateContext) ?? {};
  return (
    <Button
      {...props}
      aria-label="Close"
      isIcon
      name="close"
      onPress={(e) => {
        props.onPress?.(e);
        close?.();
      }}
      type="button"
      variant="tertiary"
    >
      <IconX aria-hidden />
    </Button>
  );
}
DialogCloseButton.displayName = "DialogCloseButton";

/* -----------------------------------------------------------------------------
 * DialogContent
 * ---------------------------------------------------------------------------*/

export interface DialogContentProps extends HTMLProps<HTMLDivElement> {
  /**
   * The dialog's main content, which scrolls when it's too tall to fit.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode DialogContent} is the scrollable content of a {@linkcode Dialog}.
 */
export function DialogContent({ ref, ...props }: DialogContentProps) {
  return (
    <div
      {...props}
      className={twMerge(dialogContentStyles(), props.className)}
      data-dialog-content
      ref={ref}
    />
  );
}
DialogContent.displayName = "DialogContent";

const dialogContentStyles = tv({
  base: [
    "shrink grow scrollbar-thin overflow-y-auto",
    "p-4",
    "text-sm",

    "group-has-data-dialog-footer/dialog:pb-2",
    "group-has-data-dialog-header/dialog:pt-2",
  ],
});

/* -----------------------------------------------------------------------------
 * DialogFooter
 * ---------------------------------------------------------------------------*/

export interface DialogFooterProps extends HTMLProps<HTMLElement> {
  /**
   * The footer's content, such as buttons.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode DialogFooter} is the bottom of a {@linkcode Dialog}, below its content, usually for actions.
 */
export function DialogFooter({ children, ...props }: DialogFooterProps) {
  return (
    <footer
      {...props}
      className={twMerge(dialogFooterStyles(), props.className)}
      data-dialog-footer
    >
      {children}
    </footer>
  );
}
DialogFooter.displayName = "DialogFooter";

const dialogFooterStyles = tv({
  base: [
    "min-h-10",
    "flex shrink-0 items-center justify-between gap-2",
    "p-4",

    "group-has-data-dialog-content/dialog:pt-2",
  ],
});

/* -----------------------------------------------------------------------------
 * DialogHeader
 * ---------------------------------------------------------------------------*/

export interface DialogHeaderProps extends HTMLProps<HTMLElement> {
  /**
   * The header's content, such as a {@linkcode DialogTitle} and a {@linkcode DialogCloseButton}.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode DialogHeader} is the top of a {@linkcode Dialog}, which holds its title.
 */
export function DialogHeader(props: DialogHeaderProps) {
  return (
    <header
      {...props}
      className={twMerge(dialogHeaderStyles(), props.className)}
      data-dialog-header
    />
  );
}
DialogHeader.displayName = "DialogHeader";

const dialogHeaderStyles = tv({
  base: [
    "flex shrink-0 items-center justify-between gap-4",
    "p-4",

    "group-has-data-dialog-content/dialog:pb-2",
  ],
});

/* -----------------------------------------------------------------------------
 * DialogTitle
 * ---------------------------------------------------------------------------*/

export interface DialogTitleProps extends Omit<
  HeadingProps,
  "level" | "slot"
> {}

/**
 * {@linkcode DialogTitle} is the heading of a {@linkcode Dialog}, which names it for screen readers. Without one, give
 * the {@linkcode Dialog} an `aria-label`.
 */
export function DialogTitle({ children, ...props }: DialogTitleProps) {
  return (
    <Heading
      {...props}
      className={twMerge("mb-0 text-base", props.className)}
      level={3}
      slot="title"
    >
      {children}
    </Heading>
  );
}
DialogTitle.displayName = "DialogTitle";

/* -----------------------------------------------------------------------------
 * DialogTrigger
 * ---------------------------------------------------------------------------*/

export interface DialogTriggerProps extends RACDialogTriggerProps {
  /**
   * The element that opens the dialog, and the dialog.
   */
  children: ReactNode;
}

/**
 * {@linkcode DialogTrigger} opens a {@linkcode Dialog} when its trigger is pressed.
 */
export function DialogTrigger(props: DialogTriggerProps) {
  return <RACDialogTrigger {...props} />;
}
DialogTrigger.displayName = "DialogTrigger";

/* -----------------------------------------------------------------------------
 * DialogModal
 * ---------------------------------------------------------------------------*/

export interface DialogModalProps extends RACModalOverlayProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DialogModal} holds a {@linkcode Dialog}, and blocks the rest of the page while it's open.
 */
export function DialogModal({
  isDismissable = true,
  ...props
}: DialogModalProps) {
  return (
    <RACModal
      {...props}
      className={mergeClassName(modalStyles(), props.className)}
      isDismissable={isDismissable}
    />
  );
}
DialogModal.displayName = "DialogModal";

const modalStyles = tv({
  base: [
    "relative",
    "h-dvh w-dvw",
    "md:size-auto md:max-h-[75dvh]",
    "flex items-center justify-center",
    "transition-transform duration-200 ease-out",

    "md:entering:scale-95",
    "md:exiting:scale-98",
    // ensure content behind is immediately interactive
    "exiting:pointer-events-none",
    "exiting:ease-in",

    "forced-colors:bg-[Canvas]",
  ],
});

/* -----------------------------------------------------------------------------
 * DialogModalOverlay
 * ---------------------------------------------------------------------------*/

export interface DialogModalOverlayProps extends Omit<
  RACModalOverlayProps,
  "className"
> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DialogModalOverlay} dims the page behind a {@linkcode DialogModal}.
 */
export function DialogModalOverlay({
  isDismissable = true,
  ...props
}: DialogModalOverlayProps) {
  return (
    <RACModalOverlay
      {...props}
      className={modalOverlayStyles()}
      isDismissable={isDismissable}
    />
  );
}
DialogModalOverlay.displayName = "DialogModalOverlay";

const modalOverlayStyles = tv({
  base: [
    "fixed inset-0 z-50",
    "h-dvh w-dvw",
    "flex items-center justify-center",
    "text-center",
    "transition-opacity duration-200 ease-out",

    "bg-overlay",

    "entering:opacity-0",
    // ensure content behind is immediately interactive
    "exiting:pointer-events-none",
    "exiting:opacity-0",
  ],
});
