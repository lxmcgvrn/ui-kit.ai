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
        'no list item that has data-no-markdown',
        '<main><ul><li>Source</li><li data-no-markdown>Markdown</li></ul></main>',
        '-   Source\n',
    ],
])('keeps %s', (_, html, markdown) => {
    expect(toMarkdown(html)).toBe(markdown)
})

test.each([
    [
        'with a divider under its header',
        '<tr><th>Class</th><th>Variable</th></tr>',
        '<tr><td><code>bg-base</code></td><td><code>--bg-base</code></td></tr>',
        '| Class | Variable |\n| --- | --- |\n| `bg-base` | `--bg-base` |\n',
    ],
    [
        'without a column that has data-no-markdown',
        '<tr><th>Class</th><th data-no-markdown>Info</th></tr>',
        '<tr><td>bg-base</td><td data-no-markdown>Aa</td></tr>',
        '| Class |\n| --- |\n| bg-base |\n',
    ],
    [
        'with the pipes in its cells escaped',
        '<tr><th>A | B</th></tr>',
        "<tr><td><code>'lg' | 'sm'</code></td></tr>",
        "| A \\| B |\n| --- |\n| `'lg' \\| 'sm'` |\n",
    ],
    [
        'with the paragraphs in a cell on one line',
        '<tr><th>Description</th></tr>',
        '<tr><td><p>The size.</p><p>Default: <code>1</code></p></td></tr>',
        '| Description |\n| --- |\n| The size. Default: `1` |\n',
    ],
])('writes a table %s', (_, head, body, markdown) => {
    const html = `<main><table><thead>${head}</thead><tbody>${body}</tbody></table></main>`

    expect(toMarkdown(html)).toBe(markdown)
})

test('throws when the page has no main', () => {
    expect(() => toMarkdown('<p>Hello</p>')).toThrow('no <main>')
})
