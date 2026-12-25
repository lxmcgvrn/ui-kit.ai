"use client";

import type { ComponentPropsWithoutRef, ForwardedRef } from "react";
import type {
  TextProps as RACTextProps,
  ToastProps as RACToastProps,
  ToastRegionProps as RACToastRegionProps,
} from "react-aria-components";

import {
  Text as RACText,
  UNSTABLE_Toast as RACToast,
  UNSTABLE_ToastContent as RACToastContent,
  UNSTABLE_ToastRegion as RACToastRegion,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { Intent } from "../../types/intent";

import { CloseButton, type CloseButtonProps } from "../../lib/close-button";
import { mergeClassName } from "../../lib/merge-class-name";
import { noticeStyles } from "../../styles/notice";

/* -----------------------------------------------------------------------------
 * Toast
 * ---------------------------------------------------------------------------*/

export interface ToastProps<T> extends RACToastProps<T> {
  /**
   * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
   */
  intent?: Intent;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Toast} shows a brief message above the page, such as the result of something a user just did.
 *
 * @see https://react-aria.adobe.com/Toast
 */
export function Toast<T>({ intent, ...props }: ToastProps<T>) {
  return (
    <RACToast
      {...props}
      className={mergeClassName([toastStyles(), intent], props.className)}
    />
  );
}
Toast.displayName = "Toast";

const toastStyles = tv({
  base: [
    "focus-ring bg-base-raised shadow-2xl",
    "transition duration-200 ease-out starting:scale-95 starting:opacity-0",
  ],
  extend: noticeStyles,
});

/* -----------------------------------------------------------------------------
 * ToastRegion
 * ---------------------------------------------------------------------------*/

export interface ToastRegionProps<T> extends RACToastRegionProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ToastRegion} shows the toasts of a queue in the corner of the page. Put one at the root of your app.
 */
export function ToastRegion<T>(props: ToastRegionProps<T>) {
  return (
    <RACToastRegion
      {...props}
      className={mergeClassName(toastRegionStyles(), props.className)}
    />
  );
}
ToastRegion.displayName = "ToastRegion";

const toastRegionStyles = tv({
  base: [
    "fixed inset-x-4 bottom-4 z-50 ml-auto max-w-sm",
    "focus-ring flex flex-col-reverse gap-2 rounded-lg",
  ],
});

/* -----------------------------------------------------------------------------
 * ToastContent
 * ---------------------------------------------------------------------------*/

export interface ToastContentProps extends ComponentPropsWithoutRef<
  typeof RACToastContent
> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ToastContent} is the message of a {@linkcode Toast}, which screen readers announce when it appears.
 */
export function ToastContent(props: ToastContentProps) {
  return (
    <RACToastContent
      {...props}
      className={twMerge("min-w-0 flex-1", props.className)}
    />
  );
}
ToastContent.displayName = "ToastContent";

/* -----------------------------------------------------------------------------
 * ToastTitle
 * ---------------------------------------------------------------------------*/

export interface ToastTitleProps extends Omit<RACTextProps, "slot"> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode ToastTitle} says what happened, and names its {@linkcode Toast} for screen readers.
 */
export function ToastTitle(props: ToastTitleProps) {
  return (
    <RACText
      {...props}
      className={twMerge("text-hi-contrast block font-medium", props.className)}
      slot="title"
    />
  );
}
ToastTitle.displayName = "ToastTitle";

/* -----------------------------------------------------------------------------
 * ToastDescription
 * ---------------------------------------------------------------------------*/

export interface ToastDescriptionProps extends Omit<RACTextProps, "slot"> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode ToastDescription} adds detail below a {@linkcode ToastTitle}.
 */
export function ToastDescription(props: ToastDescriptionProps) {
  return (
    <RACText
      {...props}
      className={twMerge("block", props.className)}
      slot="description"
    />
  );
}
ToastDescription.displayName = "ToastDescription";

/* -----------------------------------------------------------------------------
 * ToastCloseButton
 * ---------------------------------------------------------------------------*/

export interface ToastCloseButtonProps extends CloseButtonProps {}

/**
 * {@linkcode ToastCloseButton} closes its {@linkcode Toast}. Put it after the {@linkcode ToastContent}, so that screen
 * readers announce the message first.
 */
export function ToastCloseButton(props: ToastCloseButtonProps) {
  return <CloseButton {...props} />;
}
ToastCloseButton.displayName = "ToastCloseButton";
