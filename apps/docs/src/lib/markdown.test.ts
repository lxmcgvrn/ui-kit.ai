import { expect, test } from 'vitest'

import { toMarkdown } from './markdown'

test.each([
    ['only what is in main', '<nav>Docs</nav><main><h1>Button</h1></main>', '# Button\n'],
    [
        'neither buttons nor what has data-no-markdown',
        '<main><div data-no-markdown><p>Preview</p></div><button>Copy</button><p>Save</p></main>',
        'Save\n',
    ],
    [
        'neither list items nor table cells that have data-no-markdown',
        '<main><ul><li>Source</li><li data-no-markdown>Markdown</li></ul><table><tbody><tr><td>bg-base</td><td data-no-markdown>Aa</td></tr></tbody></table></main>',
        '-   Source\n\n| bg-base |\n',
    ],
    [
        'a table, with its first row as its header',
        '<main><table><thead><tr><th>Class</th><th>Variable</th></tr></thead><tbody><tr><td><code>bg-base</code></td><td><code>--bg-base</code></td></tr></tbody></table></main>',
        '| Class | Variable |\n| --- | --- |\n| `bg-base` | `--bg-base` |\n',
    ],
    [
        'the pipes in a table cell',
        '<main><table><tbody><tr><td>a | b</td></tr></tbody></table></main>',
        '| a \\| b |\n',
    ],
])('keeps %s', (_, html, markdown) => {
    expect(toMarkdown(html)).toBe(markdown)
})

test('writes a props table as a table, with a row for each prop', () => {
    const html = `<main><dl data-props>
        <div><dt><code>value</code></dt><dd data-type="string"><pre><code>string</code></pre></dd><dd data-required>Required</dd><dd data-description><p>The text to <a href="/copy">copy</a>.</p></dd></div>
        <div><dt><code>size</code></dt><dd data-type="'lg' | 'sm'"><pre><code>'lg'\n| 'sm'</code></pre></dd><dd data-default>Default: <code>'lg'</code></dd></div>
    </dl></main>`

    expect(toMarkdown(html)).toBe(`| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`value\` (required) | \`string\` |  | The text to [copy](/copy). |
| \`size\` | \`'lg' \\| 'sm'\` | \`'lg'\` |  |
`)
})

test('throws when the page has no main', () => {
    expect(() => toMarkdown('<p>Hello</p>')).toThrow('no <main>')
})
