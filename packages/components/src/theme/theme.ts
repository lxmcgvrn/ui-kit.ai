import Handlebars from 'handlebars'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

interface Scale {
  name: string
  source: string
  steps: Step[]
}

interface Step {
  name: string
  value: string
}

const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const tailwind = readFileSync(fileURLToPath(import.meta.resolve('tailwindcss/theme.css')), 'utf8')

/** One color of Tailwind's palette, such as `stone` `500`. */
function color(source: string, step: string): string {
  const value = new RegExp(String.raw`--color-${source}-${step}:\s*([^;]+);`).exec(tailwind)?.[1]
  if (value == null) throw new Error(`Tailwind has no ${source}-${step}.`)
  return value
}

/** A Tailwind palette under our name, from `50` to `950`. */
function scale(name: string, source: string): Scale {
  return { name, source, steps: STEPS.map((step) => ({ name: step, value: color(source, step) })) }
}

const SCALES: Scale[] = [
  scale('neutral', 'stone'),
  scale('red', 'red'),
  scale('yellow', 'amber'),
  scale('green', 'emerald'),
  scale('blue', 'blue'),
]

/** A color with an alpha, so it tints what's behind it. */
function translucent(value: string, alpha: string): string {
  return value.replace(/\)$/, ` / ${alpha})`)
}

/** Tailwind's black is hex, so it's written out here to take an alpha. */
const BLACK = 'oklch(0% 0 0)'

const directory = import.meta.dirname
const source = readFileSync(path.join(directory, 'theme.hbs'), 'utf8')
// eslint-disable-next-line sonarjs/disabled-auto-escaping -- The output is CSS, which has no HTML to escape.
const template = Handlebars.compile(source, { noEscape: true })

writeFileSync(
  path.join(directory, 'theme.gen.css'),
  template({
    overlay: translucent(BLACK, '20%'),
    scales: SCALES,
    shadow: { dark: translucent(BLACK, '95%'), light: translucent(color('stone', '900'), '47%') },
  })
)
