import type { ReactNode } from 'react'

import { render, waitFor } from '@testing-library/react'
import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'

import { CodeBlock, CodeBlockBody } from '../../components/code-block/code-block'
import { ShikiProvider } from '../shiki-provider/shiki-provider'
import { DEFAULT_THEMES, getHighlighter, highlight, loadHighlighter } from './highlight'

/** Spans across lines: a template string, a block comment and JSX. */
const MULTI_LINE = `const greeting = \`Hello,
\${name}!\`
/* A comment
   over two lines */
export const Card = () => (
  <div className="card">
    {greeting}
  </div>
)`

afterEach(() => {
  vi.restoreAllMocks()
})

/** Each line as `[character, style]` pairs, read from the rendered spans. */
function styledCharacters(lines: ReactNode[]): string[][] {
  const { container, unmount } = render(
    <>
      {lines.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
    </>
  )
  const result = [...container.children].map((row) =>
    [...row.querySelectorAll('span')].flatMap((span) =>
      Array.from(span.textContent ?? '', (character) => `${character} ${span.getAttribute('style') ?? ''}`)
    )
  )
  unmount()

  return result
}

function textOf(lines: ReactNode[]): string {
  const { container, unmount } = render(
    <>
      {lines.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
    </>
  )
  const text = [...container.children].map((row) => row.textContent).join('\n')
  unmount()

  return text
}

/** Counts tokenizations: each one reads its end state once. */
async function watchTokenizer() {
  return vi.spyOn(await getHighlighter(), 'getLastGrammarState')
}

test('line by line colors every character as one pass does, across multi-line strings, comments and JSX', async () => {
  const highlightLines = await loadHighlighter('tsx')

  expect(styledCharacters(highlightLines(MULTI_LINE))).toEqual(styledCharacters(await highlight(MULTI_LINE, 'tsx')))
})

test('streaming a character re-tokenizes the line that grew, and nothing else', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const block = Array.from({ length: 300 }, (_, index) => `const value${String(index)} = ${String(index)}`).join('\n')
  highlightLines(block)
  const tokenizer = await watchTokenizer()

  highlightLines(`${block};`)

  expect(tokenizer).toHaveBeenCalledTimes(1)
})

test('highlighting the same code again touches Shiki zero times, and returns the same nodes', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const first = highlightLines(MULTI_LINE)
  const tokenizer = await watchTokenizer()

  const second = highlightLines(MULTI_LINE)

  expect(tokenizer).not.toHaveBeenCalled()
  expect(second.every((node, index) => node === first[index])).toBe(true)
})

test('an edit re-highlights from the changed line down, and reuses every line above it', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const lines = Array.from({ length: 50 }, (_, index) => `let line${String(index)} = ${String(index)}`)
  highlightLines(lines.join('\n'))
  const tokenizer = await watchTokenizer()

  lines[9] = 'let edited = true'
  highlightLines(lines.join('\n'))

  expect(tokenizer).toHaveBeenCalledTimes(41)
})

test('a line keeps its last 8 versions, so memory stays bounded as a line streams', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const versions = Array.from({ length: 12 }, (_, index) => `const first = 0\nconst version = ${String(index)}`)
  for (const version of versions) highlightLines(version)
  const tokenizer = await watchTokenizer()

  highlightLines(versions.at(-1) ?? '')
  highlightLines(versions.at(-8) ?? '')
  expect(tokenizer).not.toHaveBeenCalled()

  highlightLines(versions[0] ?? '')
  expect(tokenizer).toHaveBeenCalledTimes(1)
})

test('many blocks in one language keep their lines, so a long chat re-renders without Shiki', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const blocks = Array.from({ length: 20 }, (_, index) => `const block = ${String(index)}\nblock + 1\nblock + 2`)
  for (const block of blocks) highlightLines(block)
  const tokenizer = await watchTokenizer()

  for (const block of blocks) highlightLines(block)

  expect(tokenizer).not.toHaveBeenCalled()
})

test('a long plain or terminal block keeps its lines, and streaming re-highlights the last', async () => {
  const tokenizer = await watchTokenizer()

  for (const language of ['text', 'ansi']) {
    const highlightLines = await loadHighlighter(language)
    const block = Array.from({ length: 30 }, (_, index) => `step ${String(index)} done`).join('\n')
    highlightLines(block)
    tokenizer.mockClear()

    highlightLines(block)
    expect(tokenizer).not.toHaveBeenCalled()

    highlightLines(`${block}!`)
    expect(tokenizer).toHaveBeenCalledTimes(1)
  }
})

test('streaming into a 2,000-line block stays well inside a frame per update', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const longBlock = Array.from({ length: Math.ceil(2000 / MULTI_LINE.split('\n').length) }, () => MULTI_LINE).join('\n')
  let code = longBlock
  highlightLines(code)

  const updates = 100
  const start = performance.now()
  for (let update = 0; update < updates; update++) {
    code += update % 10 === 9 ? '\n' : 'x'
    highlightLines(code)
  }
  const perUpdate = (performance.now() - start) / updates

  expect(longBlock.split('\n').length).toBeGreaterThanOrEqual(2000)
  expect(perUpdate).toBeLessThan(8)
})

test('CRLF line endings highlight like LF, with no stray carriage returns', async () => {
  const highlightLines = await loadHighlighter('tsx')
  const lf = 'const a = 1\nconst b = 2\n'

  expect(styledCharacters(highlightLines(lf.replaceAll('\n', '\r\n')))).toEqual(styledCharacters(highlightLines(lf)))
  expect(textOf(await highlight(lf.replaceAll('\n', '\r\n'), 'tsx'))).toBe('const a = 1\nconst b = 2')
})

test('a trailing newline adds no line, blank lines stay, and empty code is one empty line', async () => {
  const highlightLines = await loadHighlighter('tsx')

  expect(highlightLines('a\n\nb\n')).toHaveLength(3)
  expect(textOf(highlightLines('a\n\nb\n'))).toBe('a\n\nb')
  expect(textOf(highlightLines(''))).toBe('')
})

test('language names ignore case and accept aliases, and unknown ones stay plain', async () => {
  const colored = async (language: string) => {
    const [line] = styledCharacters(await highlight('const answer = 42', language))

    return line?.some((character) => character.includes('color')) ?? false
  }

  expect(await colored('TypeScript')).toBe(true)
  expect(await colored('JS')).toBe(true)
  expect(await colored('not-a-language')).toBe(false)
  // Inherited object keys aren't grammars, and must not break later loads.
  expect(await colored('constructor')).toBe(false)
  expect(await colored('python')).toBe(true)
  expect(textOf(await highlight('const answer = 42', 'not-a-language'))).toBe('const answer = 42')
})

test('a very long line stays plain, so minified code can’t flood the page with spans', async () => {
  const highlightLines = await loadHighlighter('json')
  const minified = `[${Array.from({ length: 3000 }, (_, index) => String(index)).join(',')}]`

  const { container, unmount } = render(<>{highlightLines(minified)}</>)

  expect(container.querySelectorAll('span').length).toBeLessThan(5)
  expect(container.textContent).toBe(minified)
  unmount()
})

test('themes are configurable, and one theme for both schemes colors every token once', async () => {
  const themes = { dark: 'nord', light: 'min-light' } as const
  const [custom] = styledCharacters(await highlight('const a = 1', 'ts', themes))
  const [defaults] = styledCharacters(await highlight('const a = 1', 'ts', DEFAULT_THEMES))
  const [single = []] = styledCharacters(await highlight('const a = 1', 'ts', { dark: 'nord', light: 'nord' }))

  expect(custom).not.toEqual(defaults)
  expect(single.every((character) => character.includes('color:') && !character.includes('light-dark'))).toBe(true)
})

test('bold and italic from the theme survive, with one theme or a pair', async () => {
  for (const themes of [DEFAULT_THEMES, { dark: 'github-dark', light: 'github-dark' }] as const) {
    const { container, unmount } = render(<>{await highlight('*soft* **loud**', 'md', themes)}</>)
    const styleOf = (text: string) => [...container.querySelectorAll('span')].find((span) => span.textContent === text)?.style

    expect(styleOf('*soft*')?.fontStyle).toBe('italic')
    expect(styleOf('**loud**')?.fontWeight).toBe('bold')
    unmount()
  }
})

test('terminal output takes each theme’s colors, and drops the escape codes', async () => {
  const highlightLines = await loadHighlighter('ansi')

  for (const lines of [await highlight('\u001B[31mfailed\u001B[0m in 2s', 'ansi'), highlightLines('\u001B[31mfailed\u001B[0m in 2s')]) {
    const { container, unmount } = render(<>{lines}</>)
    const [failed, rest] = container.querySelectorAll('span')

    expect(container.textContent).toBe('failed in 2s')
    expect(failed?.style.color).toContain('light-dark')
    expect(failed?.style.color).not.toBe(rest?.style.color)
    unmount()
  }
})

test('providers with different themes share a page without sharing colors', async () => {
  const { container } = render(
    <>
      <ShikiProvider>
        <CodeBlock>
          <CodeBlockBody language='ts'>const a = 1</CodeBlockBody>
        </CodeBlock>
      </ShikiProvider>
      <ShikiProvider themes={{ dark: 'vitesse-dark', light: 'vitesse-light' }}>
        <CodeBlock>
          <CodeBlockBody language='ts'>const a = 1</CodeBlockBody>
        </CodeBlock>
      </ShikiProvider>
    </>
  )

  await waitFor(() => {
    expect(container.querySelectorAll('code span[style]').length).toBeGreaterThan(4)
  })
  const [first, second] = [...container.querySelectorAll('code')].map((code) => code.querySelector('span[style]')?.getAttribute('style'))
  expect(first).not.toBe(second)
})

test('concurrent requests for a language load its grammar once', async () => {
  const shiki = await getHighlighter()
  const loadLanguage = vi.spyOn(shiki, 'loadLanguage')

  await Promise.all([loadHighlighter('rust'), loadHighlighter('rust'), highlight('fn main() {}', 'rust'), highlight('fn x() {}', 'Rust')])

  expect(loadLanguage.mock.calls.filter((languages) => languages.includes('rust'))).toHaveLength(1)
})

test('a failed load leaves code plain, and is not retried on every call', async () => {
  const shiki = await getHighlighter()
  const loadLanguage = vi.spyOn(shiki, 'loadLanguage').mockRejectedValueOnce(new Error('offline'))

  expect(textOf(await highlight('const x = 1', 'zig'))).toBe('const x = 1')
  expect(textOf(await highlight('const y = 2', 'zig'))).toBe('const y = 2')
  expect(loadLanguage.mock.calls.filter((languages) => languages.includes('zig'))).toHaveLength(1)
})

test('server-rendered code hydrates without a mismatch, then highlights', async () => {
  await loadHighlighter('ts')
  const tree = (
    <ShikiProvider>
      <CodeBlock>
        <CodeBlockBody language='ts'>const hydrated = true</CodeBlockBody>
      </CodeBlock>
    </ShikiProvider>
  )
  const container = document.createElement('div')
  container.innerHTML = renderToString(tree)
  document.body.append(container)
  const consoleError = vi.spyOn(console, 'error')
  const recoverableErrors: unknown[] = []

  await act(async () => {
    hydrateRoot(container, tree, { onRecoverableError: (error) => recoverableErrors.push(error) })
    await Promise.resolve()
  })

  expect(recoverableErrors).toEqual([])
  expect(consoleError).not.toHaveBeenCalled()
  expect(container.querySelectorAll('code span[style]').length).toBeGreaterThan(1)
  expect(container.querySelector('code')?.textContent).toBe('const hydrated = true')
  container.remove()
})

test('the server path returns fresh nodes on every call, so RSC never sees one node twice', async () => {
  const [first] = await highlight('const a = 1', 'ts')
  const [second] = await highlight('const a = 1', 'ts')

  expect(first).not.toBe(second)
})
