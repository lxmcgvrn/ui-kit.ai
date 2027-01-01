import { expect, test } from "vitest";

import { genIntentUtils } from "../intent";

const EXPECTED = `
@utility default {
	:where(&) {
		--theme-default-bg-accent-hi-contrast: var(--theme-default-bg-accent-hi-contrast);
		--theme-default-bg-accent-lo-contrast: var(--theme-default-bg-accent-lo-contrast);
		--theme-default-bg-accent-md-contrast: var(--theme-default-bg-accent-md-contrast);
		--theme-default-bg-base: var(--theme-default-bg-base);
		--theme-default-bg-base-raised: var(--theme-default-bg-base-raised);
		--theme-default-bg-overlay: var(--theme-default-bg-overlay);
		--theme-default-bg-tint-hi-contrast: var(--theme-default-bg-tint-hi-contrast);
		--theme-default-bg-tint-lo-contrast: var(--theme-default-bg-tint-lo-contrast);
		--theme-default-bg-tint-md-contrast: var(--theme-default-bg-tint-md-contrast);
		--theme-default-border-hi-contrast: var(--theme-default-border-hi-contrast);
		--theme-default-border-lo-contrast: var(--theme-default-border-lo-contrast);
		--theme-default-border-md-contrast: var(--theme-default-border-md-contrast);
		--theme-default-on-accent: var(--theme-default-on-accent);
		--theme-default-outline-focus: var(--theme-default-outline-focus);
		--theme-default-text-hi-contrast: var(--theme-default-text-hi-contrast);
		--theme-default-text-lo-contrast: var(--theme-default-text-lo-contrast);
		--theme-default-text-placeholder: var(--theme-default-text-placeholder);
	}
}
@utility error {
	:where(&) {
		--theme-default-bg-accent-hi-contrast: var(--theme-error-bg-accent-hi-contrast);
		--theme-default-bg-accent-lo-contrast: var(--theme-error-bg-accent-lo-contrast);
		--theme-default-bg-accent-md-contrast: var(--theme-error-bg-accent-md-contrast);
		--theme-default-bg-base: var(--theme-error-bg-base);
		--theme-default-bg-base-raised: var(--theme-error-bg-base-raised);
		--theme-default-bg-overlay: var(--theme-error-bg-overlay);
		--theme-default-bg-tint-hi-contrast: var(--theme-error-bg-tint-hi-contrast);
		--theme-default-bg-tint-lo-contrast: var(--theme-error-bg-tint-lo-contrast);
		--theme-default-bg-tint-md-contrast: var(--theme-error-bg-tint-md-contrast);
		--theme-default-border-hi-contrast: var(--theme-error-border-hi-contrast);
		--theme-default-border-lo-contrast: var(--theme-error-border-lo-contrast);
		--theme-default-border-md-contrast: var(--theme-error-border-md-contrast);
		--theme-default-on-accent: var(--theme-error-on-accent);
		--theme-default-outline-focus: var(--theme-error-outline-focus);
		--theme-default-text-hi-contrast: var(--theme-error-text-hi-contrast);
		--theme-default-text-lo-contrast: var(--theme-error-text-lo-contrast);
		--theme-default-text-placeholder: var(--theme-error-text-placeholder);
	}
}
@utility info {
	:where(&) {
		--theme-default-bg-accent-hi-contrast: var(--theme-info-bg-accent-hi-contrast);
		--theme-default-bg-accent-lo-contrast: var(--theme-info-bg-accent-lo-contrast);
		--theme-default-bg-accent-md-contrast: var(--theme-info-bg-accent-md-contrast);
		--theme-default-bg-base: var(--theme-info-bg-base);
		--theme-default-bg-base-raised: var(--theme-info-bg-base-raised);
		--theme-default-bg-overlay: var(--theme-info-bg-overlay);
		--theme-default-bg-tint-hi-contrast: var(--theme-info-bg-tint-hi-contrast);
		--theme-default-bg-tint-lo-contrast: var(--theme-info-bg-tint-lo-contrast);
		--theme-default-bg-tint-md-contrast: var(--theme-info-bg-tint-md-contrast);
		--theme-default-border-hi-contrast: var(--theme-info-border-hi-contrast);
		--theme-default-border-lo-contrast: var(--theme-info-border-lo-contrast);
		--theme-default-border-md-contrast: var(--theme-info-border-md-contrast);
		--theme-default-on-accent: var(--theme-info-on-accent);
		--theme-default-outline-focus: var(--theme-info-outline-focus);
		--theme-default-text-hi-contrast: var(--theme-info-text-hi-contrast);
		--theme-default-text-lo-contrast: var(--theme-info-text-lo-contrast);
		--theme-default-text-placeholder: var(--theme-info-text-placeholder);
	}
}
@utility success {
	:where(&) {
		--theme-default-bg-accent-hi-contrast: var(--theme-success-bg-accent-hi-contrast);
		--theme-default-bg-accent-lo-contrast: var(--theme-success-bg-accent-lo-contrast);
		--theme-default-bg-accent-md-contrast: var(--theme-success-bg-accent-md-contrast);
		--theme-default-bg-base: var(--theme-success-bg-base);
		--theme-default-bg-base-raised: var(--theme-success-bg-base-raised);
		--theme-default-bg-overlay: var(--theme-success-bg-overlay);
		--theme-default-bg-tint-hi-contrast: var(--theme-success-bg-tint-hi-contrast);
		--theme-default-bg-tint-lo-contrast: var(--theme-success-bg-tint-lo-contrast);
		--theme-default-bg-tint-md-contrast: var(--theme-success-bg-tint-md-contrast);
		--theme-default-border-hi-contrast: var(--theme-success-border-hi-contrast);
		--theme-default-border-lo-contrast: var(--theme-success-border-lo-contrast);
		--theme-default-border-md-contrast: var(--theme-success-border-md-contrast);
		--theme-default-on-accent: var(--theme-success-on-accent);
		--theme-default-outline-focus: var(--theme-success-outline-focus);
		--theme-default-text-hi-contrast: var(--theme-success-text-hi-contrast);
		--theme-default-text-lo-contrast: var(--theme-success-text-lo-contrast);
		--theme-default-text-placeholder: var(--theme-success-text-placeholder);
	}
}
@utility warning {
	:where(&) {
		--theme-default-bg-accent-hi-contrast: var(--theme-warning-bg-accent-hi-contrast);
		--theme-default-bg-accent-lo-contrast: var(--theme-warning-bg-accent-lo-contrast);
		--theme-default-bg-accent-md-contrast: var(--theme-warning-bg-accent-md-contrast);
		--theme-default-bg-base: var(--theme-warning-bg-base);
		--theme-default-bg-base-raised: var(--theme-warning-bg-base-raised);
		--theme-default-bg-overlay: var(--theme-warning-bg-overlay);
		--theme-default-bg-tint-hi-contrast: var(--theme-warning-bg-tint-hi-contrast);
		--theme-default-bg-tint-lo-contrast: var(--theme-warning-bg-tint-lo-contrast);
		--theme-default-bg-tint-md-contrast: var(--theme-warning-bg-tint-md-contrast);
		--theme-default-border-hi-contrast: var(--theme-warning-border-hi-contrast);
		--theme-default-border-lo-contrast: var(--theme-warning-border-lo-contrast);
		--theme-default-border-md-contrast: var(--theme-warning-border-md-contrast);
		--theme-default-on-accent: var(--theme-warning-on-accent);
		--theme-default-outline-focus: var(--theme-warning-outline-focus);
		--theme-default-text-hi-contrast: var(--theme-warning-text-hi-contrast);
		--theme-default-text-lo-contrast: var(--theme-warning-text-lo-contrast);
		--theme-default-text-placeholder: var(--theme-warning-text-placeholder);
	}
}
`;

test("genIntentUtils", async () => {
  expect(`\n${await genIntentUtils()}\n`).toEqual(EXPECTED);
});
