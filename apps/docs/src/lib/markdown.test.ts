import { expect, test } from 'vitest'

import { toMarkdown } from './markdown'

test.each([
    ['only what is in main', '<nav>Docs</nav><main><h1>Button</h1></main>', '# Button\n'],
    [
        'the code of a demo, but not the demo or its controls',
        '<main><div data-no-markdown><div role="tablist"><div role="tab">Preview</div><div role="tab">Code</div></div><a href="/source" aria-label="View source"><svg></svg></a></div><div data-no-markdown><p>Save</p></div><button>Copy</button><pre><code class="block language-tsx"><span>&lt;Button&gt;</span>\n<span>  Save</span></code></pre></main>',
        '```tsx\n<Button>\n  Save\n```\n',
    ],
])('keeps %s', (_, html, markdown) => {
    expect(toMarkdown(html, new Map())).toBe(markdown)
})

test('prints a props table as the interface it documents', () => {
    const html = '<main><dl data-props="Meter"><div><dt>value</dt></div></dl></main>'
    const interfaces = new Map([['Meter', 'interface MeterProps {\n  value: number\n}\n']])

    expect(toMarkdown(html, interfaces)).toBe(
        '```ts\ninterface MeterProps {\n  value: number\n}\n```\n'
    )
})

test('throws when a props table has no interface', () => {
    const html = '<main><dl data-props="Meter"><div><dt>value</dt></div></dl></main>'

    expect(() => toMarkdown(html, new Map())).toThrow('no interface for Meter')
})

test('throws when the page has no main', () => {
    expect(() => toMarkdown('<p>Hello</p>', new Map())).toThrow('no <main>')
})
