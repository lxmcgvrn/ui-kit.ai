"use client";

import { type HTMLProps, type JSX, useEffect, useRef, useState } from "react";
import { tv, twMerge } from "tailwind-variants";

export interface AnimatedIconProps extends Omit<
  HTMLProps<HTMLSpanElement>,
  "children"
> {
  /**
   * The icon to show, or `null` for none. It animates when a different icon replaces it, or the same one with a new `key`.
   */
  children: JSX.Element | null;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode AnimatedIcon} fades from one icon to the next when its icon changes, such as play to pause.
 */
export function AnimatedIcon({
  children,
  className,
  ...props
}: AnimatedIconProps) {
  const [id, setId] = useState(0);
  const [icon, setIcon] = useState(children);
  const [oldIcon, setOldIcon] = useState<JSX.Element | null>();
  const oldIconRef = useRef<HTMLSpanElement>(null);

  if (icon !== children) {
    setIcon(children);

    if (icon?.type !== children?.type || icon?.key !== children?.key) {
      setId(id + 1);
      setOldIcon(icon);
    }
  }

  // Takes the old icon away once it has faded out, or at once if it doesn't fade.
  useEffect(() => {
    if (oldIconRef.current == null) {
      return;
    }

    const animations = oldIconRef.current.getAnimations();

    Promise.all(animations.map(({ finished }) => finished)).then(
      () => {
        setOldIcon(undefined);
      },
      () => {
        // Another icon replaced it first.
      },
    );
  }, [id]);

  return (
    <span {...props} className={twMerge("inline-grid", className)}>
      {oldIcon !== undefined && (
        <span
          aria-hidden
          className={iconStyles()}
          key={id - 1}
          ref={oldIconRef}
        >
          {oldIcon}
        </span>
      )}
      <span className={iconStyles()} key={id}>
        {children}
      </span>
    </span>
  );
}
AnimatedIcon.displayName = "AnimatedIcon";

const iconStyles = tv({
  base: [
    // layout
    "col-start-1 row-start-1 grid place-items-center",
    // motion
    "transition-[opacity,scale,filter] duration-200 ease-out",
    // context
    // The new icon, but not the first one to show
    "not-only:starting:opacity-0",
    "motion-safe:not-only:starting:scale-50 motion-safe:not-only:starting:blur-[2px]",
    // The old icon
    "not-last:opacity-0",
    "motion-safe:not-last:scale-50 motion-safe:not-last:blur-[2px]",
  ],
});
