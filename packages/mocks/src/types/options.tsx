import type { ReactNode } from 'react'

import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

/** An option, rendered as a `ListBoxItem` or `MenuItem`. */
export interface MockOption {
  icon?: ReactNode
  id: string
  textValue: string
}

export type MockOptionsSchema = MockOption | MockOptionsSection

/** A group of options, rendered as a section with a header. */
export interface MockOptionsSection {
  id: string
  items: MockOption[]
  textValue: string
}

interface Options {
  withIcon?: boolean
  withSections?: boolean
}

const getItems = ({ withIcon }: Options) => ({
  apple: {
    icon: withIcon === true ? <LucideApple /> : undefined,
    id: 'apple',
    textValue: 'Apple',
  },
  banana: {
    icon: withIcon === true ? <LucideBanana /> : undefined,
    id: 'banana',
    textValue: 'Banana',
  },
  carrot: {
    icon: withIcon === true ? <LucideCarrot /> : undefined,
    id: 'carrot',
    textValue: 'Carrot',
  },
  spinach: {
    icon: withIcon === true ? <LucideLeafyGreen /> : undefined,
    id: 'spinach',
    textValue: 'Spinach',
  },
})

export function getMockOptions(options: Options & { withSections: true }): MockOptionsSection[]
export function getMockOptions(options?: Options & { withSections?: false }): MockOption[]
export function getMockOptions(options: Options = {}): MockOptionsSchema[] {
  const { apple, banana, carrot, spinach } = getItems(options)

  return options.withSections === true
    ? [
        {
          id: 'fruits',
          items: [banana, apple],
          textValue: 'Fruits',
        },
        {
          id: 'vegetables',
          items: [carrot, spinach],
          textValue: 'Vegetables',
        },
      ]
    : [apple, banana, carrot, spinach]
}
