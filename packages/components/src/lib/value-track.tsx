import type { ReactNode } from "react";

import { trackFillStyles, trackStyles } from "../styles/track";

export interface ValueTrackProps {
  /**
   * The label. The value's text needs it to make sense, so is only shown with one.
   */
  children?: ReactNode;
  /**
   * Whether there's no telling how much is done, so a bar slides along the track.
   */
  /**
   * Whether there's no telling how much is done, so a bar slides along the track.
   */
  isIndeterminate?: boolean;
  /**
   * How much of the track to fill, from 0 to 100.
   */
  percentage?: number;
  /**
   * The value as text, such as "40%".
   */
  /**
   * The value as text, such as "40%".
   */
  valueText?: string;
}

/**
 * What a `Meter` and a `ProgressBar` have in common: a label, a value, and the track it fills.
 */
export function ValueTrack({
  children,
  isIndeterminate,
  percentage,
  valueText,
}: ValueTrackProps) {
  return (
    <>
      {children}
      {children != null && valueText}
      <div className={trackStyles()}>
        <div
          className={trackFillStyles({ isIndeterminate })}
          style={{ width: percentage == null ? undefined : `${percentage}%` }}
        />
      </div>
    </>
  );
}
ValueTrack.displayName = "ValueTrack";
