import { privatePlacement } from './private-placement.mjs'
import { sectionDivider } from './section-divider.mjs'
import { sectionExports } from './section-exports.mjs'

/** Lays component modules out in sections, one public export each. */
export default {
  meta: { name: '@ui-kit.ai/eslint-plugin-package-structure' },
  rules: {
    'private-placement': privatePlacement,
    'section-divider': sectionDivider,
    'section-exports': sectionExports,
  },
}
