import type { Intent as ThemeIntent } from '@ui-kit.ai/theme'

import { getMockOptions } from '@ui-kit.ai/mocks'
import { expect, expectTypeOf, test } from 'vitest'

import type { Intent } from '../components/lib/types/intent'
import type { OptionsSchema } from '../components/lib/types/options'

/* Compile-time guards between packages that must not depend on each other. */

test('`Intent` is the theme intent union', () => {
  expectTypeOf<Intent>().toEqualTypeOf<ThemeIntent>()
})

test('mock options are accepted wherever the library takes options', () => {
  const listbox: OptionsSchema<'listbox'>[] = getMockOptions({ withIcon: true, withSections: true })
  const menu: OptionsSchema<'menu'>[] = getMockOptions()

  expect([listbox, menu]).toHaveLength(2)
})
