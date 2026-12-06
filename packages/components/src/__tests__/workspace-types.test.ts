import type { Intent as ThemeIntent } from '@ui-kit.ai/theme'

import { expectTypeOf, test } from 'vitest'

import type { Intent } from '../components/lib/types/intent'

/* Compile-time guards between packages that must not depend on each other. */

test('`Intent` is the theme intent union', () => {
  expectTypeOf<Intent>().toEqualTypeOf<ThemeIntent>()
})
