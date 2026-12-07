import * as radix from '@radix-ui/colors'
import Handlebars from 'handlebars'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

type Mode = 'dark' | 'light'

interface Scale {
  name: string
  source: string
  steps: Step[]
}

interface Step extends Record<Mode, string> {
  name: string
}

type Variant = '' | 'A'

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

/** One Radix color: a step of a scale, from its solid or its alpha variant. */
function color(source: string, index: number, mode: Mode, variant: Variant): string {
  const scales: Partial<Record<string, Record<string, string>>> = radix
  const value = scales[`${source}${mode === 'dark' ? 'Dark' : ''}${variant}`]?.[`${source}${variant}${index.toString()}`]
  if (value == null) throw new Error(`Radix has no ${source}${variant} ${index.toString()} for ${mode}.`)
  return value
}

/** A Radix scale under our name: steps `1` to `12`, then alpha `a1` to `a12`. */
function scale(name: string, source: string): Scale {
  const variants: Variant[] = ['', 'A']
  const steps = variants.flatMap((variant) =>
    STEPS.map((index) => ({
      dark: color(source, index, 'dark', variant),
      light: color(source, index, 'light', variant),
      name: `${variant.toLowerCase()}${index.toString()}`,
    }))
  )
  return { name, source, steps }
}

const SCALES: Scale[] = [
  scale('neutral', 'sand'),
  scale('red', 'red'),
  scale('amber', 'amber'),
  scale('green', 'grass'),
  scale('blue', 'blue'),
]

const directory = import.meta.dirname
const source = readFileSync(path.join(directory, 'theme.hbs'), 'utf8')
// eslint-disable-next-line sonarjs/disabled-auto-escaping -- The output is CSS, which has no HTML to escape.
const template = Handlebars.compile(source, { noEscape: true })

writeFileSync(path.join(directory, 'theme.gen.css'), template({ darkShadow: radix.blackA.blackA12, scales: SCALES }))
