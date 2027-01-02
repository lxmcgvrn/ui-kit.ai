export enum Color {
  BG_ACCENT_HI_CONTRAST = "bg-accent-hi-contrast",
  BG_ACCENT_LO_CONTRAST = "bg-accent-lo-contrast",
  BG_ACCENT_MD_CONTRAST = "bg-accent-md-contrast",
  BG_BASE = "bg-base",
  BG_BASE_RAISED = "bg-base-raised",
  BG_OVERLAY = "bg-overlay",
  BG_TINT_HI_CONTRAST = "bg-tint-hi-contrast",
  BG_TINT_LO_CONTRAST = "bg-tint-lo-contrast",
  BG_TINT_MD_CONTRAST = "bg-tint-md-contrast",
  BORDER_HI_CONTRAST = "border-hi-contrast",
  BORDER_LO_CONTRAST = "border-lo-contrast",
  BORDER_MD_CONTRAST = "border-md-contrast",
  OUTLINE_FOCUS = "outline-focus",
  TEXT_HI_CONTRAST = "text-hi-contrast",
  TEXT_LO_CONTRAST = "text-lo-contrast",
  TEXT_ON_ACCENT = "text-on-accent",
  TEXT_PLACEHOLDER = "text-placeholder",
}

export enum Intent {
  DEFAULT = "default",
  ERROR = "error",
  INFO = "info",
  SUCCESS = "success",
  WARNING = "warning",
}

export interface ColorPaletteInput {
  accent: string;
  error: string;
  success: string;
  warning: string;
}
