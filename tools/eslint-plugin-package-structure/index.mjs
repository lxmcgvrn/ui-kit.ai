/** @import { Rule } from 'eslint' */

import { privatePlacement } from './private-placement.mjs'
import { sectionDivider } from './section-divider.mjs'
import { sectionExports } from './section-exports.mjs'

/** Lays component modules out in sections, one public export each. */
export default {
  meta: { name: '@ui-kit.ai/eslint-plugin-package-structure' },
  // Typed as ESLint rules: its config rejects typescript-eslint's stricter type.
  rules: /** @type {Record<'private-placement' | 'section-divider' | 'section-exports', Rule.RuleModule>} */ (
    /** @type {unknown} */ ({
      'private-placement': privatePlacement,
      'section-divider': sectionDivider,
      'section-exports': sectionExports,
    })
  ),
}
