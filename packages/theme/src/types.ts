export enum Color {
    BG_BASE = 'bg-base',
    BG_BASE_RAISED = 'bg-base-raised',
    BG_PRIMARY = 'bg-primary',
    BG_PRIMARY_HOVER = 'bg-primary-hover',
    BG_TINT_HI_CONTRAST = 'bg-tint-hi-contrast',
    BG_TINT_LO_CONTRAST = 'bg-tint-lo-contrast',
    BORDER_HI_CONTRAST = 'border-hi-contrast',
    BORDER_LO_CONTRAST = 'border-lo-contrast',
    BORDER_MD_CONTRAST = 'border-md-contrast',
    OUTLINE_FOCUS = 'outline-focus',
    TEXT_ACCENT = 'text-accent',
    TEXT_HI_CONTRAST = 'text-hi-contrast',
    TEXT_LO_CONTRAST = 'text-lo-contrast',
    TEXT_PLACEHOLDER = 'text-placeholder',
}

export enum Intent {
    DEFAULT = 'default',
    ERROR = 'error',
    INFO = 'info',
    SUCCESS = 'success',
    WARNING = 'warning',
}

export enum TwBorderUtility {
    HI_CONTRAST = 'border-hi-contrast',
    LO_CONTRAST = 'border-lo-contrast',
    MD_CONTRAST = 'border-md-contrast',
}

export interface ColorPaletteInput {
    accent: string
    error: string
    success: string
    warning: string
}
