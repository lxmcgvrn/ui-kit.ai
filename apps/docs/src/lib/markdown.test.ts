import { expect, test } from 'vitest'

import { toMarkdown } from './markdown'

test.each([
    ['only what is in main', '<nav>Docs</nav><main><h1>Button</h1></main>', '# Button\n'],
    [
        'the code of a demo, but not the demo',
        '<main><div data-demo><p>Save</p></div><button>View code</button><pre><code class="block language-tsx"><span>&lt;Button&gt;</span>\n<span>  Save</span></code></pre></main>',
        '```tsx\n<Button>\n  Save\n```\n',
    ],
    [
        'a prop, with its name as a heading',
        '<main><dl><dt><code>size_</code><p>Default: <code>"sm"</code></p></dt><dd><p>How big.</p></dd></dl></main>',
        '### `size_`\n\nDefault: `"sm"`\n\nHow big.\n',
    ],
])('keeps %s', (_, html, markdown) => {
    expect(toMarkdown(html)).toBe(markdown)
})

test('throws when the page has no main', () => {
    expect(() => toMarkdown('<p>Hello</p>')).toThrow('no <main>')
})
