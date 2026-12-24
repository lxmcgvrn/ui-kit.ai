import { expect, test } from "vitest";

import { genIntentUtils } from "../intent";

const EXPECTED = `
@utility default {
	--theme-default-bg-base: var(--theme-default-bg-base);
	--theme-default-bg-base-raised: var(--theme-default-bg-base-raised);
	--theme-default-bg-primary: var(--theme-default-bg-primary);
	--theme-default-bg-primary-hover: var(--theme-default-bg-primary-hover);
	--theme-default-bg-tint-hi-contrast: var(--theme-default-bg-tint-hi-contrast);
	--theme-default-bg-tint-lo-contrast: var(--theme-default-bg-tint-lo-contrast);
	--theme-default-border-hi-contrast: var(--theme-default-border-hi-contrast);
	--theme-default-border-lo-contrast: var(--theme-default-border-lo-contrast);
	--theme-default-border-md-contrast: var(--theme-default-border-md-contrast);
	--theme-default-outline-focus: var(--theme-default-outline-focus);
	--theme-default-text-accent: var(--theme-default-text-accent);
	--theme-default-text-hi-contrast: var(--theme-default-text-hi-contrast);
	--theme-default-text-lo-contrast: var(--theme-default-text-lo-contrast);
	--theme-default-text-placeholder: var(--theme-default-text-placeholder);
}
@utility error {
	--theme-default-bg-base: var(--theme-error-bg-base);
	--theme-default-bg-base-raised: var(--theme-error-bg-base-raised);
	--theme-default-bg-primary: var(--theme-error-bg-primary);
	--theme-default-bg-primary-hover: var(--theme-error-bg-primary-hover);
	--theme-default-bg-tint-hi-contrast: var(--theme-error-bg-tint-hi-contrast);
	--theme-default-bg-tint-lo-contrast: var(--theme-error-bg-tint-lo-contrast);
	--theme-default-border-hi-contrast: var(--theme-error-border-hi-contrast);
	--theme-default-border-lo-contrast: var(--theme-error-border-lo-contrast);
	--theme-default-border-md-contrast: var(--theme-error-border-md-contrast);
	--theme-default-outline-focus: var(--theme-error-outline-focus);
	--theme-default-text-accent: var(--theme-error-text-accent);
	--theme-default-text-hi-contrast: var(--theme-error-text-hi-contrast);
	--theme-default-text-lo-contrast: var(--theme-error-text-lo-contrast);
	--theme-default-text-placeholder: var(--theme-error-text-placeholder);
}
@utility info {
	--theme-default-bg-base: var(--theme-info-bg-base);
	--theme-default-bg-base-raised: var(--theme-info-bg-base-raised);
	--theme-default-bg-primary: var(--theme-info-bg-primary);
	--theme-default-bg-primary-hover: var(--theme-info-bg-primary-hover);
	--theme-default-bg-tint-hi-contrast: var(--theme-info-bg-tint-hi-contrast);
	--theme-default-bg-tint-lo-contrast: var(--theme-info-bg-tint-lo-contrast);
	--theme-default-border-hi-contrast: var(--theme-info-border-hi-contrast);
	--theme-default-border-lo-contrast: var(--theme-info-border-lo-contrast);
	--theme-default-border-md-contrast: var(--theme-info-border-md-contrast);
	--theme-default-outline-focus: var(--theme-info-outline-focus);
	--theme-default-text-accent: var(--theme-info-text-accent);
	--theme-default-text-hi-contrast: var(--theme-info-text-hi-contrast);
	--theme-default-text-lo-contrast: var(--theme-info-text-lo-contrast);
	--theme-default-text-placeholder: var(--theme-info-text-placeholder);
}
@utility success {
	--theme-default-bg-base: var(--theme-success-bg-base);
	--theme-default-bg-base-raised: var(--theme-success-bg-base-raised);
	--theme-default-bg-primary: var(--theme-success-bg-primary);
	--theme-default-bg-primary-hover: var(--theme-success-bg-primary-hover);
	--theme-default-bg-tint-hi-contrast: var(--theme-success-bg-tint-hi-contrast);
	--theme-default-bg-tint-lo-contrast: var(--theme-success-bg-tint-lo-contrast);
	--theme-default-border-hi-contrast: var(--theme-success-border-hi-contrast);
	--theme-default-border-lo-contrast: var(--theme-success-border-lo-contrast);
	--theme-default-border-md-contrast: var(--theme-success-border-md-contrast);
	--theme-default-outline-focus: var(--theme-success-outline-focus);
	--theme-default-text-accent: var(--theme-success-text-accent);
	--theme-default-text-hi-contrast: var(--theme-success-text-hi-contrast);
	--theme-default-text-lo-contrast: var(--theme-success-text-lo-contrast);
	--theme-default-text-placeholder: var(--theme-success-text-placeholder);
}
@utility warning {
	--theme-default-bg-base: var(--theme-warning-bg-base);
	--theme-default-bg-base-raised: var(--theme-warning-bg-base-raised);
	--theme-default-bg-primary: var(--theme-warning-bg-primary);
	--theme-default-bg-primary-hover: var(--theme-warning-bg-primary-hover);
	--theme-default-bg-tint-hi-contrast: var(--theme-warning-bg-tint-hi-contrast);
	--theme-default-bg-tint-lo-contrast: var(--theme-warning-bg-tint-lo-contrast);
	--theme-default-border-hi-contrast: var(--theme-warning-border-hi-contrast);
	--theme-default-border-lo-contrast: var(--theme-warning-border-lo-contrast);
	--theme-default-border-md-contrast: var(--theme-warning-border-md-contrast);
	--theme-default-outline-focus: var(--theme-warning-outline-focus);
	--theme-default-text-accent: var(--theme-warning-text-accent);
	--theme-default-text-hi-contrast: var(--theme-warning-text-hi-contrast);
	--theme-default-text-lo-contrast: var(--theme-warning-text-lo-contrast);
	--theme-default-text-placeholder: var(--theme-warning-text-placeholder);
}
`;

test("genIntentUtils", async () => {
  expect(`\n${await genIntentUtils()}\n`).toEqual(EXPECTED);
});
